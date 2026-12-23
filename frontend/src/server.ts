import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine({
  // Hostnames allowed to reach the SSR server (SSRF protection).
  // In production set ALLOWED_HOSTS to your domain, e.g. ALLOWED_HOSTS=www.glowpick.com,glowpick.com
  allowedHosts: (process.env['ALLOWED_HOSTS'] || 'localhost,127.0.0.1')
    .split(',')
    .map((host) => host.trim()),
});

/**
 * Example Express Rest API endpoints can be defined here.
 * Uncomment and define endpoints as necessary.
 *
 * Example:
 * ```ts
 * app.get('/api/{*splat}', (req, res) => {
 *   // Handle API request
 * });
 * ```
 */

/**
 * Proxy the dynamic sitemap from the backend API so it lives on the same
 * domain as the site (required by search engines). Set API_URL in production.
 */
app.get('/sitemap.xml', async (_req, res) => {
  try {
    const apiUrl = process.env['API_URL'] || 'http://localhost:3000';
    const upstream = await fetch(`${apiUrl}/sitemap.xml`);
    if (!upstream.ok) throw new Error(`API responded ${upstream.status}`);
    res.type('application/xml').send(await upstream.text());
  } catch {
    res.status(502).type('text/plain').send('Sitemap temporarily unavailable');
  }
});

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) => (response ? writeResponseToNodeResponse(response, res) : next()))
    .catch(next);
});

/**
 * Start the server if this module is the main entry point, or it is ran via PM2.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
