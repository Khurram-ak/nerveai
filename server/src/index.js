import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoose from 'mongoose';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import contactRouter from './routes/contact.js';
import { telegramWebhookRouter, startApprovalDemo } from './approval-demo.js';

const PORT = Number(process.env.PORT) || 5050;
const isProd = process.env.NODE_ENV === 'production';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDist = path.resolve(__dirname, '../../client/dist');

const app = express();
app.set('trust proxy', 1);
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: (process.env.CORS_ORIGIN || 'http://localhost:5173').split(',').map((s) => s.trim()) }));
app.use(express.json({ limit: '20kb' }));

app.get('/api/health', (_req, res) =>
  res.json({ ok: true, db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' }),
);
app.use('/api/contact', contactRouter);
app.use('/api/telegram/webhook', telegramWebhookRouter);
app.use('/api', (_req, res) => res.status(404).json({ ok: false, message: 'Not found' }));

// In production, serve the built React app from the same origin
if (isProd) {
  app.use(express.static(clientDist, { maxAge: '7d', index: false }));
  app.get('/{*splat}', (_req, res) => res.sendFile(path.join(clientDist, 'index.html')));
}

const uri = process.env.MONGODB_URI;
if (uri) {
  mongoose
    .connect(uri, { serverSelectionTimeoutMS: 5000 })
    .then(() => {
      console.log('[db] MongoDB connected');
      startApprovalDemo().catch((err) => console.error('[approval] worker not started:', err.message));
    })
    .catch((err) => console.error('[db] MongoDB connection failed:', err.message));
} else {
  console.warn('[db] MONGODB_URI not set — contact submissions will return 503');
}

app.listen(PORT, () => console.log(`[api] listening on http://localhost:${PORT}`));
