import { defineConfig, loadEnv } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { handle as career } from './api/career.js';
import { handle as contact } from './api/contact.js';

/* Lets the forms send email during `npm run dev` and `npm run preview`, as they do on the server. */
function formApi() {
  const use = ({ middlewares, config }) => {
    for (const [path, handle] of Object.entries({ '/api/career': career, '/api/contact': contact })) {
      middlewares.use(path, async (req, res) => {
        if (req.method !== 'POST') {
          res.writeHead(405).end();
          return;
        }
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        const request = new Request(`http://localhost${path}`, {
          method: 'POST',
          headers: { 'Content-Type': req.headers['content-type'] ?? '' },
          body: Buffer.concat(chunks),
        });
        /* Read for every form, so that a change in .env.local works at once. */
        const response = await handle(request, loadEnv(config.mode, config.root, 'MAIL_'));
        res.writeHead(response.status, { 'Content-Type': 'application/json' });
        res.end(await response.text());
      });
    }
  };
  return { name: 'form-api', configureServer: use, configurePreviewServer: use };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), formApi()],
});
