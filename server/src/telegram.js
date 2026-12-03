// Enquiry alerts to the owner's own Telegram bot (Bot API sendMessage only).
// Does not call setWebhook or getUpdates, so it never changes how the bot receives updates.
import { APPROVER_TELEGRAM_ID } from './approval-demo.js';

const token = () => process.env.TELEGRAM_BOT_TOKEN;
export const telegramConfigured = () => Boolean(token());

export async function sendTelegramAlert(d) {
  if (!token()) throw new Error('Telegram not configured');
  const text = [
    '📩 New NerveAI enquiry',
    `Name: ${d.fullName}`,
    `Business: ${d.businessName}`,
    `Email: ${d.email}`,
    `Phone: ${d.phone || '—'}`,
    `Industry: ${d.industry}`,
    `Goal:\n${d.automationGoal}`,
    d.additionalInfo ? `Additional info:\n${d.additionalInfo}` : '',
  ].filter(Boolean).join('\n\n').slice(0, 4000); // Telegram limit is 4096 chars

  const res = await fetch(`https://api.telegram.org/bot${token()}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    // Plain text (no parse_mode) so customer input can't inject formatting or links.
    body: JSON.stringify({ chat_id: APPROVER_TELEGRAM_ID, text, disable_web_page_preview: true }),
    signal: AbortSignal.timeout(15000),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || !body.ok) throw new Error(`Telegram ${res.status}: ${body.description || 'error'}`);
}
