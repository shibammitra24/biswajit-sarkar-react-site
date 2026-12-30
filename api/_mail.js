import nodemailer from 'nodemailer';

/* Shared by the form scripts in this folder. The underscore keeps Vercel from publishing this file
   as an address of its own. The MAIL_ settings are explained in .env.example. */

const EMAIL = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

export const answer = (status, error) =>
  Response.json(error ? { ok: false, error } : { ok: true }, { status });

/* The checked fields of a form, or null if it cannot be accepted.
   limits: the longest accepted text for each field. multiline: the one field that may have line breaks. */
export function readFields(data, { limits, required, multiline }) {
  /* "website" is hidden from visitors, so only automated spam fills it in. */
  if (!data || typeof data !== 'object' || data.website) return null;
  const fields = {};
  for (const [name, limit] of Object.entries(limits)) {
    const value = typeof data[name] === 'string' ? data[name].trim() : '';
    if (value.length > limit) return null;
    fields[name] = name === multiline ? value : value.replace(/\s+/g, ' ');
  }
  return required.every((name) => fields[name]) && EMAIL.test(fields.email) ? fields : null;
}

/* Sends one email from the mailbox in the settings and answers the website. */
export async function sendMail(settings, { fromName, to, ...mail }) {
  const { MAIL_HOST = 'smtp.gmail.com', MAIL_PORT = '465', MAIL_USER, MAIL_PASS, MAIL_TO } = settings;
  if (!MAIL_USER || !MAIL_PASS) {
    console.error(`${fromName}: MAIL_USER and MAIL_PASS are not set. See .env.example.`);
    return answer(500, 'not-configured');
  }

  const secure = MAIL_PORT === '465';
  const transport = nodemailer.createTransport({
    host: MAIL_HOST,
    port: Number(MAIL_PORT),
    secure,
    requireTLS: !secure, /* never send the password unencrypted */
    auth: { user: MAIL_USER, pass: MAIL_PASS },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 8000,
  });

  try {
    await transport.sendMail({
      from: { name: fromName, address: MAIL_USER },
      to: to || MAIL_TO || MAIL_USER,
      ...mail,
    });
    return answer(200);
  } catch (error) {
    console.error(`${fromName}: the email was not sent.`, error.message);
    return answer(502, 'not-sent');
  }
}
