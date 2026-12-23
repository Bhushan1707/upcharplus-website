import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { once } from 'node:events';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import { REDIRECTS, cleanPathname } from './src/seo/redirects.ts';
import { getAppointmentDoctors } from './src/config/appointmentConfig.ts';
import {
  createSubmissionFingerprint,
  validateAppointmentInput,
  type AppointmentInput,
  type NormalizedAppointmentInput,
} from './src/utils/appointmentValidation.ts';
import {
  createEnquiryFingerprint,
  validateContactEnquiryInput,
  type ContactEnquiryInput,
} from './src/utils/contactValidation.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(__dirname, 'data');
const APPOINTMENTS_FILE = path.join(DATA_DIR, 'appointments.json');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'contact-enquiries.json');

interface StoredAppointment extends Omit<NormalizedAppointmentInput, 'age'> {
  age?: number;
  id: string;
  referenceCode: string;
  status: 'pending_confirmation';
  fingerprint: string;
  submittedAt: string;
  doctorName?: string;
}

interface StoredContactEnquiry {
  id: string;
  referenceCode: string;
  status: 'received';
  fingerprint: string;
  submittedAt: string;
  fullName: string;
  mobileNumber: string;
  email: string;
  enquiryAbout: string;
  message: string;
  turnstileVerified: boolean;
}

async function readStoredAppointments(): Promise<StoredAppointment[]> {
  let raw: string;
  try {
    raw = await fs.readFile(APPOINTMENTS_FILE, 'utf-8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw error;
  }
  const records = JSON.parse(raw);
  if (!Array.isArray(records)) throw new Error('Expected an array of appointment records.');
  return records;
}

async function writeStoredAppointments(records: StoredAppointment[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const pendingFile = `${APPOINTMENTS_FILE}.${crypto.randomUUID()}.tmp`;
  try {
    await fs.writeFile(pendingFile, JSON.stringify(records, null, 2), 'utf-8');
    await fs.rename(pendingFile, APPOINTMENTS_FILE);
  } finally {
    await fs.rm(pendingFile, { force: true }).catch(() => {});
  }
}

let appointmentQueue = Promise.resolve();

function saveAppointment(input: NormalizedAppointmentInput) {
  const save = appointmentQueue.then(async () => {
    const fingerprint = createSubmissionFingerprint(input);
    const existing = await readStoredAppointments();
    const now = new Date();
    const duplicate = existing.find(
      (item) =>
        now.getTime() - Date.parse(item.submittedAt) < 15 * 60 * 1000 &&
        createSubmissionFingerprint(item) === fingerprint
    );
    if (duplicate) return { duplicate: true, record: duplicate };

    const id = crypto.randomUUID();
    const doctor = getAppointmentDoctors(input.department ?? '').find(
      (option) => option.value === input.doctorId
    );
    const record: StoredAppointment = {
      id,
      referenceCode: `UP-${id.slice(0, 6).toUpperCase()}`,
      status: 'pending_confirmation',
      fingerprint,
      submittedAt: now.toISOString(),
      ...input,
      doctorName: doctor?.label,
    };
    existing.push(record);
    await writeStoredAppointments(existing);
    return { duplicate: false, record };
  });
  appointmentQueue = save.then(() => undefined, () => undefined);
  return save;
}

function readOptionalString(value: unknown): string | undefined {
  if (value === undefined) return undefined;
  return typeof value === 'string' ? value : '';
}

async function readStoredEnquiries(): Promise<StoredContactEnquiry[]> {
  try {
    const raw = await fs.readFile(ENQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeStoredEnquiries(records: StoredContactEnquiry[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(ENQUIRIES_FILE, JSON.stringify(records, null, 2), 'utf-8');
}

async function verifyTurnstileToken(token: string, secretKey: string): Promise<boolean> {
  const formBody = new URLSearchParams({
    secret: secretKey,
    response: token,
  });
  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: formBody.toString(),
  });
  if (!response.ok) return false;
  const payload = (await response.json()) as { success?: boolean };
  return payload.success === true;
}

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'upchar-plus-clinic' });
  });

  app.post('/api/appointments', async (req, res) => {
    try {
      const body = req.body ?? {};
      const input: AppointmentInput = {
        fullName: typeof body.fullName === 'string' ? body.fullName : '',
        age: typeof body.age === 'number' || typeof body.age === 'string' ? body.age : '',
        phoneNumber: typeof body.phoneNumber === 'string' ? body.phoneNumber : '',
        service: typeof body.service === 'string' ? body.service : '',
        preferredDate: typeof body.preferredDate === 'string' ? body.preferredDate : '',
        appointmentType: readOptionalString(body.appointmentType),
        department: readOptionalString(body.department),
        doctorId: readOptionalString(body.doctorId),
      };

      const validation = validateAppointmentInput(input);
      if (!validation.isValid) {
        return res.status(400).json({
          ok: false,
          message: 'Please review the highlighted fields and try again.',
          errors: validation.errors,
        });
      }

      const { duplicate, record } = await saveAppointment(validation.normalized);
      if (duplicate) {
        return res.status(409).json({
          ok: false,
          code: 'DUPLICATE_REQUEST',
          message:
            'An identical appointment request was already submitted recently. Our reception team will contact you shortly.',
          referenceCode: record.referenceCode,
        });
      }

      return res.status(201).json({
        ok: true,
        status: 'pending_confirmation',
        referenceCode: record.referenceCode,
        message:
          'Appointment request received. Please note this is not yet confirmed — our reception team will contact you to confirm your slot.',
        request: {
          referenceCode: record.referenceCode,
          fullName: record.fullName,
          age: record.age,
          service: record.service,
          preferredDate: record.preferredDate,
          appointmentType: record.appointmentType,
          department: record.department,
          doctorId: record.doctorId,
          doctorName: record.doctorName,
        },
      });
    } catch {
      return res.status(500).json({
        ok: false,
        message: 'Unable to submit your request right now. Please try again in a moment.',
      });
    }
  });

  app.post('/api/contact-enquiries', async (req, res) => {
    try {
      const body = req.body ?? {};
      const turnstileSecret = process.env.TURNSTILE_SECRET_KEY?.trim() || '';
      const requireTurnstile = turnstileSecret.length > 0;

      const input: ContactEnquiryInput = {
        fullName: typeof body.fullName === 'string' ? body.fullName : '',
        mobileNumber: typeof body.mobileNumber === 'string' ? body.mobileNumber : '',
        email: typeof body.email === 'string' ? body.email : '',
        enquiryAbout: typeof body.enquiryAbout === 'string' ? body.enquiryAbout : '',
        message: typeof body.message === 'string' ? body.message : '',
        turnstileToken: typeof body.turnstileToken === 'string' ? body.turnstileToken : '',
      };

      const validation = validateContactEnquiryInput(input, { requireTurnstile });
      if (!validation.isValid) {
        return res.status(400).json({
          ok: false,
          message: 'Please review the highlighted fields and try again.',
          errors: validation.errors,
        });
      }

      let turnstileVerified = false;
      if (requireTurnstile) {
        turnstileVerified = await verifyTurnstileToken(input.turnstileToken || '', turnstileSecret);
        if (!turnstileVerified) {
          return res.status(400).json({
            ok: false,
            message: 'Security verification failed. Please retry the verification check.',
            errors: {
              turnstileToken: 'Security verification failed. Please try again.',
            },
          });
        }
      }

      const fingerprint = createEnquiryFingerprint(validation.normalized);
      const existing = await readStoredEnquiries();
      const nowMs = Date.now();
      const duplicate = existing.find(
        (item) =>
          nowMs - Date.parse(item.submittedAt) < 15 * 60 * 1000 &&
          createEnquiryFingerprint(item) === fingerprint
      );

      if (duplicate) {
        return res.status(409).json({
          ok: false,
          code: 'DUPLICATE_ENQUIRY',
          message:
            'A matching enquiry was already submitted recently. Our team will get back to you shortly.',
          referenceCode: duplicate.referenceCode,
        });
      }

      const id = crypto.randomUUID();
      const referenceCode = `ENQ-${id.slice(0, 6).toUpperCase()}`;
      const record: StoredContactEnquiry = {
        id,
        referenceCode,
        status: 'received',
        fingerprint,
        submittedAt: new Date().toISOString(),
        turnstileVerified,
        ...validation.normalized,
      };

      existing.push(record);
      await writeStoredEnquiries(existing);

      return res.status(201).json({
        ok: true,
        status: 'received',
        referenceCode,
        message:
          'Thank you for contacting UPCHAR PLUS. Your enquiry has been submitted successfully. Our team will get back to you shortly.',
        enquiry: {
          referenceCode: record.referenceCode,
          fullName: record.fullName,
          enquiryAbout: record.enquiryAbout,
        },
      });
    } catch {
      return res.status(500).json({
        ok: false,
        message: 'Unable to submit your enquiry right now. Please try again in a moment.',
      });
    }
  });

  const isDevelopment = process.env.NODE_ENV !== 'production';
  const vite = isDevelopment
    ? await createViteServer({
        server: { middlewareMode: true, ws: { server: httpServer } },
        appType: 'spa',
      })
    : undefined;

  if (vite) {
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const pagesDir = path.join(distDir, '_pages');

    // Same rules as the generated .htaccess: one redirect to the canonical path, real 404s
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/_pages/')) {
        return res.status(404).sendFile(path.join(distDir, '404.html'));
      }
      const target =
        REDIRECTS[cleanPathname(req.path)] ??
        (req.path.length > 1 && req.path.endsWith('/') ? req.path.replace(/\/+$/, '').replace(/^\/+/, '/') : null);
      if (!target) return next();
      const query = req.originalUrl.slice(req.path.length);
      return res.redirect(301, target + query);
    });
    app.use(express.static(distDir, { redirect: false }));
    app.get(/^\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?$/, (req, res, next) => {
      const file = [req.params[0], req.params[1]].filter(Boolean).join('--');
      res.sendFile(path.join(pagesDir, `${file}.html`), (error) => error && next());
    });
    app.use((_req, res) => {
      res.status(404).sendFile(path.join(distDir, '404.html'));
    });
  }

  for (let port = PORT; ; port += 1) {
    try {
      await once(httpServer.listen(port, '0.0.0.0'), 'listening');
      break;
    } catch (error) {
      const { code } = error as NodeJS.ErrnoException;
      if (!isDevelopment || code !== 'EADDRINUSE' || port === 0 || port === 65_535) {
        await vite?.close();
        throw error;
      }
    }
  }

  const { port } = httpServer.address() as AddressInfo;
  console.log(`Upchar PLUS server listening on http://localhost:${port}`);
}

startServer();
