# NerveAI Ltd: Website (MERN)

Marketing site for NerveAI, positioned as an AI agents & automation company.

- **client/**: React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion (single-page site)
- **server/**: Express + Mongoose API (`POST /api/contact` stores enquiries in MongoDB)

## Getting started

Requires Node 20+ and a MongoDB instance (local or Atlas).

```bash
npm run install:all
cp server/.env.example server/.env   # set MONGODB_URI
npm run dev                          # web on :5173, API on :5050 (proxied at /api)
```

## Production

```bash
npm run build                         # builds client/dist
NODE_ENV=production npm start         # Express serves the API and client/dist on one origin
```

To host the client separately (e.g. Vercel), set `VITE_API_URL` at build time and add the
client origin to `CORS_ORIGIN` on the server.

## Contact form

- Validation is shared in spirit between `client/src/lib/validation.ts` and `server/src/validate.js`; keep them in sync.
- Rate limit: 5 submissions / 15 min / IP. Hidden honeypot field filters basic bots.
- If MongoDB is unreachable the API returns 503 and the form shows an error. Submissions are never silently dropped.
- Enquiries are stored in the `enquiries` collection with a `status` field (`new` by default).
- Not yet included: email notification on new enquiry (add Nodemailer/Resend in `server/src/routes/contact.js`).

## Before launch, replace placeholders

- `client/src/lib/site.ts`: business email, LinkedIn URL, location
- `client/index.html`: confirm canonical URL / OG tags
- `client/public/og-image.png`: social share image (generated from `og-image.svg`)

## Structure

```
client/src/
  components/   Navbar, Logo, Button, Reveal, SectionHeader, AgentNetwork (hero visual)
  sections/     Hero, Solutions, AgentsInAction, Industries, Approach, TechStack, WhyUs, About, Contact, Footer
  data/         content.ts: all section copy in one place
  lib/          validation, site constants
server/src/
  index.js, routes/contact.js, models/Enquiry.js, validate.js
```
