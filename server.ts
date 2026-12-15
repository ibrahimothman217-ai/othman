import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProd = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT || 3000);

interface LeadSubmission {
  referenceId: string;
  name: string;
  email: string;
  company: string;
  budget: string;
  service: string;
  goal: string;
  submittedAt: string;
}

interface NewsletterSubscription {
  email: string;
  subscribedAt: string;
}

const recentLeads: LeadSubmission[] = [];
const newsletterSubscribers: NewsletterSubscription[] = [];
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLen);
}

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || 'unknown';
}

function checkRateLimit(ip: string, maxRequests = 15, windowMs = 15 * 60 * 1000): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxRequests) {
    return false;
  }
  entry.count += 1;
  return true;
}

function isSafeExternalWebhook(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

async function forwardLeadWebhook(lead: LeadSubmission): Promise<void> {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!webhookUrl || !isSafeExternalWebhook(webhookUrl)) return;

  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: 'OTHMAN GROUP Website',
        ...lead,
      }),
      signal: AbortSignal.timeout(4000),
    });
  } catch {
    // Non-blocking notification failure; submission remains recorded
  }
}

async function createApp() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, timestamp: new Date().toISOString() });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(ip)) {
      res.status(429).json({
        ok: false,
        error: 'Too many submissions from your network. Please wait 15 minutes and try again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const honeypot = sanitizeText(body?.websiteUrl, 120);
    if (honeypot.length > 0) {
      res.status(200).json({
        ok: true,
        referenceId: 'NP-RECEIVED',
        submittedAt: new Date().toISOString(),
      });
      return;
    }

    const name = sanitizeText(body?.name, 100);
    const email = sanitizeText(body?.email, 160).toLowerCase();
    const company = sanitizeText(body?.company, 140);
    const budget = sanitizeText(body?.budget, 80);
    const service = sanitizeText(body?.service, 100);
    const goal = sanitizeText(body?.goal, 2000);

    const fieldErrors: Record<string, string> = {};
    if (name.length < 2) {
      fieldErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(email)) {
      fieldErrors.email = 'Please enter a valid work email address.';
    }
    if (company.length < 2) {
      fieldErrors.company = 'Please enter your company or website name.';
    }
    if (!budget) {
      fieldErrors.budget = 'Please select an estimated monthly ad budget.';
    }
    if (goal.length < 10) {
      fieldErrors.goal = 'Please share a brief note on your target growth goals (at least 10 characters).';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please check the highlighted fields before submitting.',
        fieldErrors,
      });
      return;
    }

    const lead: LeadSubmission = {
      referenceId: `NP-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      name,
      email,
      company,
      budget,
      service: service || 'Full-Funnel Growth',
      goal,
      submittedAt: new Date().toISOString(),
    };

    recentLeads.push(lead);
    if (recentLeads.length > 500) {
      recentLeads.shift();
    }

    await forwardLeadWebhook(lead);

    res.status(201).json({
      ok: true,
      referenceId: lead.referenceId,
      submittedAt: lead.submittedAt,
    });
  });

  app.post('/api/newsletter', (req: Request, res: Response) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(`nl:${ip}`, 10, 15 * 60 * 1000)) {
      res.status(429).json({
        ok: false,
        error: 'Too many requests. Please try again shortly.',
      });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const email = sanitizeText(body?.email, 160).toLowerCase();
    if (!EMAIL_REGEX.test(email)) {
      res.status(400).json({
        ok: false,
        error: 'Please enter a valid email address.',
      });
      return;
    }

    const exists = newsletterSubscribers.some((item) => item.email === email);
    if (!exists) {
      newsletterSubscribers.push({
        email,
        subscribedAt: new Date().toISOString(),
      });
    }

    res.status(201).json({
      ok: true,
      message: 'Subscribed. Expect one practical growth teardown per month.',
    });
  });

  app.get('/robots.txt', (req: Request, res: Response) => {
    const origin =
      process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL'
        ? process.env.APP_URL.replace(/\/$/, '')
        : `${req.protocol}://${req.get('host')}`;
    res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${origin}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const origin =
      process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL'
        ? process.env.APP_URL.replace(/\/$/, '')
        : `${req.protocol}://${req.get('host')}`;
    const routes = [
      { path: '/', priority: '1.0', freq: 'weekly' },
      { path: '/services', priority: '0.9', freq: 'monthly' },
      { path: '/work', priority: '0.9', freq: 'monthly' },
      { path: '/pricing', priority: '0.8', freq: 'monthly' },
      { path: '/about', priority: '0.7', freq: 'monthly' },
      { path: '/contact', priority: '0.9', freq: 'monthly' },
      { path: '/privacy', priority: '0.3', freq: 'yearly' },
      { path: '/terms', priority: '0.3', freq: 'yearly' },
    ];
    const urls = routes
      .map(
        (r) =>
          `  <url>\n    <loc>${origin}${r.path}</loc>\n    <changefreq>${r.freq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
      )
      .join('\n');
    res
      .type('application/xml')
      .send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`OTHMAN GROUP server listening on http://0.0.0.0:${PORT}`);
  });
}

createApp();
