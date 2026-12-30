import { answer, readFields, sendMail } from './_mail.js';

/* Receives the query form of the Contacts page and emails it to the firm.
   Runs on the server only: as a function on Vercel, and inside `npm run dev` through vite.config.js. */

const RULES = {
  limits: {
    first_name: 100,
    last_name: 100,
    email: 200,
    mobile: 40,
    landline: 40,
    country: 60,
    subject: 200,
    message: 5000,
  },
  required: ['first_name', 'email', 'message'],
  multiline: 'message',
};

/* settings: the MAIL_ values. */
export async function handle(request, settings) {
  const query = readFields(await request.json().catch(() => null), RULES);
  if (!query) return answer(400, 'invalid');

  const name = `${query.first_name} ${query.last_name}`.trim();
  return sendMail(settings, {
    fromName: 'Website query',
    replyTo: { name, address: query.email },
    subject: `Website query: ${query.subject || name}`,
    text: [
      `Name: ${name}`,
      `Email: ${query.email}`,
      `Mobile: ${query.mobile || '-'}`,
      `Landline: ${query.landline || '-'}`,
      `Country: ${query.country || '-'}`,
      `Subject: ${query.subject || '-'}`,
      '',
      query.message,
    ].join('\n'),
  });
}

export const POST = (request) => handle(request, process.env);
