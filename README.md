# CareerForge Pro

CareerForge Pro is a full-stack SaaS app that helps users optimize resumes for ATS systems against specific job descriptions.

Users can:

- Upload or paste resume content
- Analyze a target job description with AI
- Rewrite resume content with ATS-focused keywords
- View an ATS match score
- Export polished PDF resumes
- Upgrade to Pro with Stripe subscriptions

## Tech Stack

### Frontend

- React 19 + Vite
- Tailwind CSS v4
- Zustand (state)
- Axios
- React Router

### Backend

- Node.js + Express 5
- MongoDB + Mongoose
- JWT authentication
- Google Gemini (`@google/generative-ai`)
- Puppeteer (PDF export)
- Stripe (subscriptions + webhooks)

## Monorepo Structure

```text
CareerForge pro/
├─ Backend/
│  ├─ server.js
│  ├─ package.json
│  └─ src/
│     ├─ app.js
│     ├─ config/
│     ├─ controllers/
│     ├─ middleware/
│     ├─ models/
│     ├─ routes/
│     ├─ services/
│     └─ templates/
├─ Frontend/
│  ├─ package.json
│  ├─ index.html
│  ├─ vite.config.js
│  └─ src/
└─ implementation_plan.md
```

## Key Features

- Secure auth flow: register, login, logout, current-user fetch
- Resume CRUD with protected routes
- AI JD analysis: keywords, must-have, nice-to-have, role summary
- AI resume rewrite with structured JSON output
- ATS score calculation from matched keyword coverage
- Resume PDF export via Puppeteer templates
- Free vs Pro gating for resume creation
- Stripe Checkout and webhook-driven subscription updates

## Prerequisites

Install these before running locally:

- Node.js 18+
- npm 9+
- MongoDB (local or Atlas)
- Google Gemini API key
- Stripe account (test mode for development)

## Environment Variables

Create `Backend/.env`:

```env
PORT=3000
MONGODB_URI=
JWT_SECRET=
CLIENT_URL=http://localhost:5173

GEMINI_API_KEY=

STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PRO_PRICE_ID=
```

Create `Frontend/.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

Important:

- Backend defaults to port `3000`.
- Frontend code currently falls back to `http://localhost:5000/api` if `VITE_API_URL` is missing, so setting `VITE_API_URL` is recommended to avoid connection issues.

## Local Development Setup

### 1) Install dependencies

```bash
cd Backend
npm install

cd ../Frontend
npm install
```

### 2) Start backend

```bash
cd Backend
npm run dev
```

### 3) Start frontend

```bash
cd Frontend
npm run dev
```

### 4) Open app

- Frontend: `http://localhost:5173`
- Backend health check: `http://localhost:3000/`

## Available Scripts

### Backend

- `npm run dev` - start backend with nodemon
- `npm start` - start backend with node

### Frontend

- `npm run dev` - start Vite dev server
- `npm run build` - production build
- `npm run preview` - preview production build
- `npm run lint` - run ESLint

## API Overview

Base URL: `/api`

### Auth (`/api/auth`)

- `POST /register`
- `POST /login`
- `POST /logout`
- `GET /me` (protected)

### Resume (`/api/resume`) (protected)

- `POST /` (plan-guarded create)
- `GET /`
- `GET /:id`
- `PATCH /:id`
- `DELETE /:id`
- `POST /:id/upload-raw`
- `POST /:id/upload-pdf`
- `POST /:id/rewrite`
- `GET /:id/export`

### Job Description (`/api/jd`) (protected)

- `POST /:resumeId/analyze`

### Stripe (`/api/stripe`)

- `POST /webhook` (raw body route)
- `POST /create-checkout-session` (protected)
- `GET /subscription` (protected)

## Stripe Webhook Setup (Local)

Use Stripe CLI to forward events:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Copy the webhook secret from CLI output into `STRIPE_WEBHOOK_SECRET`.

Recommended test events:

- `checkout.session.completed`
- `customer.subscription.updated`
- `customer.subscription.deleted`
- `invoice.payment_failed`

## Product Flow

1. User registers/logs in
2. User creates a resume entry
3. User uploads raw text or PDF
4. User submits a job description for analysis
5. AI rewrites resume content for ATS alignment
6. ATS score is computed and shown
7. User exports final resume to PDF

## Deployment Notes

- Set all backend environment variables in production.
- Ensure Chrome/Chromium dependencies are available for Puppeteer runtime.
- Configure CORS `CLIENT_URL` to your deployed frontend domain.
- Configure Stripe webhook endpoint with your production backend URL.

## Current Status

Core modules for auth, resume workflows, JD analysis, ATS scoring, PDF export, and Stripe subscriptions are implemented.

Planned improvements include:

- Expanded template library
- Cover letter generation
- OAuth providers
- Test suite expansion (unit + integration)

## License

This project currently has no explicit license file. Add one (for example MIT) if you plan to open-source it.
