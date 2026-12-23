// Vercel serverless entrypoint: the whole Express API runs as one function.
// Rewrites in vercel.json send /api/* and /sitemap.xml here.
import app from '../backend/src/app.js';

export default app;
