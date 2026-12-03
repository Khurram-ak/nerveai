import { test } from 'node:test';
import assert from 'node:assert/strict';

const calls = [];
let reply = { status: 200, body: { ok: true } };
globalThis.fetch = async (url, init) => {
  calls.push({ url: String(url), body: JSON.parse(init.body) });
  return new Response(JSON.stringify(reply.body), { status: reply.status });
};
process.env.TELEGRAM_BOT_TOKEN = '123:ABC_test';
const { sendTelegramAlert, telegramConfigured } = await import('../src/telegram.js');
const enquiry = { fullName: 'Jane <b>Doe</b>', businessName: 'Acme', email: 'jane@x.test', phone: '', industry: 'Other',
  automationGoal: 'Automate invoices [click](http://evil.test)', additionalInfo: '' };

test('sends plain-text alert to the owner only', async () => {
  calls.length = 0;
  await sendTelegramAlert(enquiry);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, 'https://api.telegram.org/bot123:ABC_test/sendMessage');
  assert.equal(calls[0].body.chat_id, '8591731568');
  assert.equal(calls[0].body.parse_mode, undefined);
  assert.ok(calls[0].body.text.includes('Jane <b>Doe</b>'));
  assert.ok(calls[0].body.text.includes('jane@x.test'));
  assert.ok(!calls[0].body.text.includes('Additional info'));
});

test('long messages are capped under Telegram limit', async () => {
  calls.length = 0;
  await sendTelegramAlert({ ...enquiry, additionalInfo: 'x'.repeat(5000) });
  assert.ok(calls[0].body.text.length <= 4000);
});

test('Telegram errors are thrown, not swallowed', async () => {
  reply = { status: 403, body: { ok: false, description: 'Forbidden: bot was blocked by the user' } };
  await assert.rejects(sendTelegramAlert(enquiry), /403: Forbidden/);
  reply = { status: 200, body: { ok: true } };
});

test('disabled without a token', () => {
  delete process.env.TELEGRAM_BOT_TOKEN;
  assert.equal(telegramConfigured(), false);
});
