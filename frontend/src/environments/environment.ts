export const environment = {
  production: false,
  /**
   * API base URL. Local dev talks to the Express server on :3000;
   * the deployed site uses the same-origin serverless API under /api.
   */
  get apiUrl(): string {
    return typeof location !== 'undefined' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1'
      ? '/api'
      : 'http://localhost:3000/api';
  },
  siteName: 'GlowPick',
  /** Public origin used for canonical URLs, Open Graph and JSON-LD. Set to your real domain in production. */
  siteUrl: 'http://localhost:4200',
};
