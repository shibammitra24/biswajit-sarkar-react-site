import { answer, readFields, sendMail } from './_mail.js';

/* Receives the application form of the Career page and emails it to the firm with the CV attached.
   Runs on the server only, like contact.js. */

const RULES = {
  limits: {
    type: 20,
    first_name: 100,
    last_name: 100,
    email: 200,
    mobile: 40,
    category: 40,
    cover: 10000,
  },
  required: ['type', 'first_name', 'last_name', 'email', 'mobile', 'category', 'cover'],
  multiline: 'cover',
};
const TYPES = ['Internship', 'Job'];
/* Also in ApplicationForm.jsx. Vercel refuses requests above 4.5 MB. */
const LARGEST_CV = 4 * 1024 * 1024;

/* The content of the file, or null if it is not a PDF of an accepted size. */
async function readPdf(file) {
  if (!file || typeof file === 'string' || file.size > LARGEST_CV) return null;
  const content = Buffer.from(await file.arrayBuffer());
  return content.subarray(0, 5).toString('latin1') === '%PDF-' ? content : null;
}

/* settings: the MAIL_ values. */
export async function handle(request, settings) {
  const data = await request.formData().catch(() => null);
  const application = data && readFields(Object.fromEntries(data), RULES);
  const cv = application && (await readPdf(data.get('cv')));
  if (!cv || !TYPES.includes(application.type)) return answer(400, 'invalid');

  const name = `${application.first_name} ${application.last_name}`;
  return sendMail(settings, {
    fromName: 'Website application',
    to: settings.MAIL_TO_CAREER,
    replyTo: { name, address: application.email },
    subject: `${application.type} application: ${name}`,
    text: [
      `Application for: ${application.type}`,
      `Name: ${name}`,
      `Email: ${application.email}`,
      `Mobile: ${application.mobile}`,
      `Category: ${application.category}`,
      '',
      application.cover,
    ].join('\n'),
    attachments: [
      {
        filename: `CV ${name.replace(/[\\/:*?"<>|]/g, '')}.pdf`,
        content: cv,
        contentType: 'application/pdf',
      },
    ],
  });
}

export const POST = (request) => handle(request, process.env);
