import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import { Enquiry } from '../models/Enquiry.js';
import { validateEnquiry } from '../validate.js';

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

  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ ok: false, message: 'Our enquiry service is temporarily unavailable. Please email us directly.' });
  }

  try {
    const enquiry = await Enquiry.create({ ...data, meta: { ip: req.ip, userAgent: req.get('user-agent') } });
    return res.status(201).json({ ok: true, id: enquiry._id });
  } catch (err) {
    console.error('[contact] failed to save enquiry', err);
    return res.status(500).json({ ok: false, message: 'Something went wrong on our side. Please try again.' });
  }
});

export default router;
