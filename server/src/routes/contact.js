import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import { Enquiry } from '../models/Enquiry.js';
import { validateEnquiry } from '../validate.js';
import { mailerConfigured, sendEnquiryEmail } from '../mailer.js';
import { telegramConfigured, sendTelegramAlert } from '../telegram.js';

const router = Router();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { ok: false, message: 'Too many submissions. Please try again in a few minutes.' },
});

router.post('/', limiter, async (req, res) => {
  // Honeypot: real users never fill this hidden field
  if (req.body?.website) return res.status(200).json({ ok: true });

  const { data, errors, valid } = validateEnquiry(req.body);
  if (!valid) return res.status(422).json({ ok: false, message: 'Please correct the highlighted fields.', errors });

  const dbReady = mongoose.connection.readyState === 1;
  if (!dbReady && !mailerConfigured) {
    return res.status(503).json({ ok: false, message: 'Our enquiry service is temporarily unavailable. Please email us directly.' });
  }

  let saved = false;
  let emailed = false;
  if (dbReady) {
    try {
      await Enquiry.create({ ...data, meta: { ip: req.ip, userAgent: req.get('user-agent') } });
      saved = true;
    } catch (err) {
      console.error('[contact] failed to save enquiry', err);
    }
  }
  if (mailerConfigured) {
    try {
      await sendEnquiryEmail(data);
      emailed = true;
    } catch (err) {
      console.error('[contact] failed to send enquiry email', err.message);
    }
  }
  // Telegram is an extra notification; it never decides whether the submission succeeded.
  if (telegramConfigured() && (saved || emailed)) {
    try {
      await sendTelegramAlert(data);
    } catch (err) {
      console.error('[contact] failed to send Telegram alert', String(err.message).replace(/bot\d+:[\w-]+/g, 'bot<token>'));
    }
  }

  if (!saved && !emailed) {
    return res.status(500).json({ ok: false, message: 'Something went wrong on our side. Please try again.' });
  }
  return res.status(201).json({ ok: true });
});

export default router;
