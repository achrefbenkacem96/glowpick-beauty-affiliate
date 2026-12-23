# GlowPick — Beauty Affiliate Marketing Website

**Live demo:** https://glowpick-beauty-affiliate.vercel.app

A complete beauty affiliate website built with **Angular (frontend)**, **Node.js / Express (REST API)** and **MongoDB**.
Visitors browse editor-tested beauty products and buy through affiliate links; an admin manages products, categories and affiliate links from a protected panel.

## Features

- **Homepage** — hero banner, stats, shop-by-category, featured products, deal-of-the-day banner, how-it-works, newsletter
- **Product listings** — search, category filter chips, sorting (newest / rating / price), filters stored in the URL so links are shareable
- **Product categories** — Skincare, Makeup, Hair Care, Fragrance, Body & Bath, Tools & Brushes
- **Product details** — image, brand, rating, price + compare-at discount, full description, tags, related products
- **Affiliate links** — every product has its own affiliate URL + network, opened with `rel="sponsored nofollow noopener"` and a clear disclosure
- **Responsive design** — mobile / tablet / desktop, sticky header with mobile menu
- **Admin panel** — JWT login, dashboard with stats, add / edit / delete products (image preview, slug auto-generation, featured & visibility toggles)
- **Blog (Glow Blog)** — article list with search/tag filter, article pages with related products and share buttons, 5 seeded SEO articles, full admin CRUD with draft/published status
- **SEO built in** — Angular **SSR + prerendering** (static pages prerendered, product/article pages server-rendered, admin client-only), per-page title/meta description, Open Graph + Twitter cards, canonical URLs, JSON-LD structured data (Product with price/rating, Article, BreadcrumbList, WebSite), dynamic `sitemap.xml`, `robots.txt`
- **Contact & About pages** — contact form stored in MongoDB, affiliate disclosure on the About page and in the footer

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | Angular 22 (standalone components, signals, lazy-loaded routes, reactive forms, SCSS) |
| Backend | Node.js 20+, Express 5, Mongoose 9 |
| Database | MongoDB |
| Auth | JWT + bcrypt password hashing, rate-limited login |
| Security | Helmet, CORS allow-list, input whitelisting, URL validation |

## Project structure (best practice)

```
beauty-affiliate/
├── docker-compose.yml          # MongoDB for local development
├── frontend/                   # Angular app
│   └── src/
│       ├── environments/       # API URL / site config
│       └── app/
│           ├── core/           # Singleton layer — imported once, never feature code
│           │   ├── models/     #   TypeScript interfaces (Product, Category…)
│           │   ├── services/   #   API services (product, category, auth, contact)
│           │   ├── guards/     #   authGuard protecting /admin/**
│           │   ├── interceptors/#   JWT interceptor
│           │   └── data/       #   Demo fallback data when the API is offline
│           ├── shared/         # Reusable UI used by several features
│           │   └── components/ #   product-card, section-heading
│           ├── layout/         # App shell: header, footer
│           └── features/       # One folder per feature, each lazy-loaded
│               ├── home/
│               ├── products/   #   product-list/ + product-detail/
│               ├── categories/
│               ├── blog/       #   blog-list/ + blog-detail/
│               ├── about/  contact/  not-found/
│               └── admin/      #   login/ + dashboard/ + product-form/ + post-list/ + post-form/
└── backend/                    # Node.js API
    └── src/
        ├── config/             # env + database connection
        ├── models/             # Mongoose schemas (Product, Category, BlogPost, User, ContactMessage)
        ├── data/               # Seed articles
        ├── controllers/        # Request handlers
        ├── routes/             # Route definitions (public vs admin)
        ├── middleware/         # JWT auth, error handling
        ├── utils/              # ApiError, slugify
        ├── app.js              # Express app (middleware + routes)
        ├── server.js           # Entry point
        └── seed.js             # Admin + categories + demo products
```

**Why this structure?** `core` holds app-wide singletons, `shared` holds reusable presentational components, `layout` is the shell, and each `features/*` folder is a self-contained, lazy-loaded slice of the site — so the initial bundle stays small and new features (blog, deals page…) slot in without touching existing code.

## Getting started

Prerequisites: **Node.js 20+** and **MongoDB** (local, Docker, or MongoDB Atlas).

```bash
# 1) Start MongoDB (skip if you already have one / use Atlas)
docker compose up -d

# 2) Backend — http://localhost:3000
cd backend
cp .env.example .env        # adjust MONGO_URI / JWT_SECRET if needed
npm install
npm run seed                # creates admin + 6 categories + 9 products + 5 blog articles
npm run dev

# 3) Frontend — http://localhost:4200  (new terminal)
cd frontend
npm install
npm start
```

Open http://localhost:4200 — the storefront and blog work immediately.

**Production / SEO build** (SSR server on port 4000):

```bash
cd frontend
npm run build               # prerenders static pages, bundles the SSR server
npm run serve:ssr:frontend  # http://localhost:4000 — full HTML for crawlers
```
Admin panel: http://localhost:4200/admin — demo login **`admin@glowpick.example` / `Admin123!`** (change it in `.env` before seeding, or create your own admin and delete the demo one).

> The frontend ships with demo fallback data, so the homepage and listings still render if the API is stopped. Admin actions always require the real API.

## API reference

Base URL: `http://localhost:3000/api`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/health` | — | Health check |
| GET | `/products?search=&category=skincare&featured=true&sort=rating&page=1&limit=24` | optional* | List products (search, filter, sort, paginate) |
| GET | `/products/:slugOrId` | optional* | Product details |
| POST | `/products` | Admin | Create product |
| PUT | `/products/:id` | Admin | Update product |
| DELETE | `/products/:id` | Admin | Delete product |
| GET | `/categories` | — | List categories |
| POST / PUT / DELETE | `/categories[/:id]` | Admin | Manage categories |
| POST | `/auth/login` | — | Admin login → JWT |
| GET | `/auth/me` | Admin | Current admin |
| GET | `/posts?search=&tag=&category=` | optional* | List blog articles (drafts only for admins) |
| GET | `/posts/:slugOrId` | optional* | Article with content + related products |
| POST / PUT / DELETE | `/posts[/:id]` | Admin | Manage articles (draft/published, SEO fields) |
| GET | `/sitemap.xml` (backend root, proxied by the SSR server) | — | Dynamic sitemap: pages, categories, products, articles |
| POST | `/contact` | — | Send a contact message |
| GET | `/contact` | Admin | List contact messages |

\* With a valid admin token, hidden (`isActive: false`) products are included; public visitors only see active ones.

## Making it yours

1. **Affiliate links** — seeded products point to `example.com/affiliate/...`. Replace each one in the admin panel with your real tracking link (Amazon Associates, ShareASale, Impact, Awin…).
2. **Products & images** — add your own products with real image URLs from the admin panel; mark the best ones *Featured* to show them on the homepage.
3. **Branding** — site name in `frontend/src/environments/environment.ts` and `index.html`; colours/fonts are CSS variables at the top of `frontend/src/styles.scss`.
4. **Production / SEO** — set a strong `JWT_SECRET`, point `MONGO_URI` to Atlas, set `CLIENT_URL` + `SITE_URL` (backend) and `siteUrl` (`frontend/src/environments/environment.ts`) to your real domain, update the `Sitemap:` line in `frontend/public/robots.txt`, then build the frontend and run the SSR server with `ALLOWED_HOSTS=www.yourdomain.com,yourdomain.com API_URL=https://api.yourdomain.com npm run serve:ssr:frontend` behind HTTPS. Submit `https://www.yourdomain.com/sitemap.xml` in Google Search Console.

## Scripts

| Where | Command | What it does |
|---|---|---|
| frontend | `npm start` | Dev server with live reload (port 4200) |
| frontend | `npm run build` | Production build: prerendered pages + SSR server bundle |
| frontend | `npm run serve:ssr:frontend` | Serve the SSR build (port 4000, `PORT` to change) |
| backend | `npm run dev` | API with auto-restart (port 3000) |
| backend | `npm start` | API, production mode |
| backend | `npm run seed` | Seed admin, categories, products, blog articles (idempotent) |

## License

Copyright (c) 2026 Achref Benkacem. All rights reserved — published for portfolio and evaluation purposes only. Commercial use requires prior written permission. See [LICENSE](LICENSE).
