import nodemailer from 'nodemailer';

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, ENQUIRY_TO, MAIL_FROM } = process.env;

export const mailerConfigured = Boolean(SMTP_USER && SMTP_PASS && ENQUIRY_TO);

const port = Number(SMTP_PORT) || 465;
const transporter = mailerConfigured
  ? nodemailer.createTransport({
      host: SMTP_HOST || 'smtp.gmail.com',
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })
  : null;

if (!mailerConfigured) console.warn('[mail] SMTP_USER/SMTP_PASS/ENQUIRY_TO not set — enquiry emails disabled');

const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export async function sendEnquiryEmail(d) {
  if (!transporter) throw new Error('Mailer not configured');
  const rows = [
    ['Name', d.fullName], ['Business', d.businessName], ['Email', d.email], ['Phone', d.phone || '—'],
    ['Industry', d.industry], ['Automation goal', d.automationGoal], ['Additional info', d.additionalInfo || '—'],
  ];
  await transporter.sendMail({
    from: MAIL_FROM || `NerveAI Website <${SMTP_USER}>`,
    to: ENQUIRY_TO,
    replyTo: d.email,
    subject: `New enquiry: ${d.fullName} — ${d.businessName}`,
    text: rows.map(([k, v]) => `${k}: ${v}`).join('\n\n'),
    html: `<h2>New website enquiry</h2><table cellpadding="6">${rows
      .map(([k, v]) => `<tr><td valign="top"><b>${k}</b></td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`)
      .join('')}</table>`,
  });
}
