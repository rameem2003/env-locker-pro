![app_banner](./banner.png)

# ENV Locker

**ENV Locker** is a web-based environment variable manager for teams. It gives every project one encrypted source of truth for its `.env` values and secrets, organized by environment — `DEV`, `PREVIEW`, and `PRODUCTION` — so teams stop chasing local files, stale copies, and secrets pasted through chat.

## Why ENV Locker?

Environment variables are the glue of every app you ship, yet for most teams they live in scattered `.env` files that are rarely committed, silently drift out of date, and get copy-pasted through messages. ENV Locker gives each project a single place to store, organize, and retrieve configuration:

- **Encrypted at rest** — values are encrypted with AES-256-GCM before they reach the database.
- **Team workspaces** — create teams, invite teammates, and keep each team's projects separate.
- **Environment isolation** — keep distinct values for `DEV`, `PREVIEW`, and `PRODUCTION`.
- **Fast onboarding** — paste existing `.env` content and edit values row by row.
- **Owner-aware controls** — team owners get project editing and environment save controls; other members get a view without those controls.

## Features

- **AES-256-GCM encryption** for stored environment values, with a random IV and authentication tag per encryption.
- **Team management** — create teams, add members by email, remove members, and protect the team owner.
- **Project management** — create, rename, describe, and delete projects inside a team.
- **Three environments per project** — `DEV`, `PREVIEW`, and `PRODUCTION` tabs.
- **Paste and edit** — import an existing `.env` file, edit key/value rows, and copy the active environment back to the clipboard.
- **Owner-aware UI** — project edit/delete and environment save controls are shown to the team owner.
- **Subscription plans** — FREE and PRO plans with plan limits and SSLCommerz checkout.
- **Google sign-in** via better-auth.
- **Public landing page** with product overview, workflow, and pricing.

## Tech Stack

| Layer           | Choice                                                                                                                               |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Framework       | [Next.js 16](https://nextjs.org) — App Router, Server Actions, Route Handlers                                                        |
| UI              | [React 19](https://react.dev), [Tailwind CSS v4](https://tailwindcss.com), [shadcn/ui](https://ui.shadcn.com) (Base UI)              |
| Language        | TypeScript                                                                                                                           |
| Database        | PostgreSQL ([Neon](https://neon.tech) free tier)                                                                                     |
| ORM             | [Prisma 7](https://www.prisma.io) with the `prisma-client` generator and `@prisma/adapter-pg`                                        |
| Authentication  | [better-auth](https://www.better-auth.com) with Google OAuth                                                                         |
| Encryption      | Node.js `crypto` — AES-256-GCM                                                                                                       |
| Payments        | [SSLCommerz](https://sslcommerz.com) (BDT)                                                                                           |
| Icons / Toasts  | [lucide-react](https://lucide.dev), [react-icons](https://react-icons.github.io/react-icons), [sonner](https://sonner.emilkowal.ski) |
| Package manager | npm                                                                                                                                  |

## Project Structure

```text
env-locker-pro/
├── prisma/
│   ├── migrations/                 # Database migrations
│   └── schema.prisma               # Prisma schema (User, Team, Project, ENVStore, …)
├── db/generated/prisma/            # Generated Prisma client
├── src/
│   ├── app/
│   │   ├── page.tsx                # Public landing page
│   │   ├── access/                 # Google sign-in page
│   │   ├── console/
│   │   │   ├── page.tsx            # Auth check + redirect to the default team
│   │   │   ├── layout.tsx          # Console shell
│   │   │   └── (dashboard)/
│   │   │       ├── upgrade/        # Pricing, checkout, success/fail/cancel pages
│   │   │       └── [team]/
│   │   │           ├── page.tsx    # Team projects
│   │   │           ├── settings/   # Team name and members
│   │   │           └── [project]/  # Environment editor (DEV / PREVIEW / PRODUCTION)
│   │   ├── api/
│   │   │   ├── auth/[...all]/      # better-auth route handler
│   │   │   ├── payment/            # SSLCommerz success / fail / cancel callbacks
│   │   │   └── plan/               # Public plan data endpoint
│   │   └── _actions/               # Server actions (team, project, subscription)
│   ├── components/                 # Shared UI (sidebar, project cards, modals, …)
│   ├── hooks/
│   └── lib/
│       ├── auth.ts                 # better-auth server configuration
│       ├── auth-client.ts          # better-auth browser client
│       ├── encryption.ts           # AES-256-GCM encrypt/decrypt helpers
│       ├── prisma.ts               # Prisma client with the pg adapter
│       ├── payment-gateway.ts      # SSLCommerz integration
│       ├── price-plan.ts           # FREE / PRO plan definitions
│       ├── createTeam.ts           # Slug generation
│       └── types.ts
├── .env.example                    # Safe environment template
├── prisma7.config.ts               # Prisma 7 CLI config
├── next.config.ts
├── components.json
└── package.json
```

## Getting Started

### 1. Prerequisites

- Node.js **20+**
- npm
- A PostgreSQL database — for example a free [Neon](https://neon.tech) database (`npx create-db` also works)

### 2. Configure environment variables

Copy the example file and fill in your own values:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

| Variable                    | Purpose                                           |
| --------------------------- | ------------------------------------------------- |
| `DATABASE_URL`              | PostgreSQL connection string                      |
| `BETTER_AUTH_SECRET`        | Long random secret used by better-auth            |
| `BETTER_AUTH_URL`           | Base URL of the app, e.g. `http://localhost:3000` |
| `GOOGLE_CLIENT_ID`          | Google OAuth client ID                            |
| `GOOGLE_CLIENT_SECRET`      | Google OAuth client secret                        |
| `NEXT_PUBLIC_APP_BASE_URL`  | Public app URL used for payment redirects         |
| `SSLCOMMERZ_STORE_ID`       | SSLCommerz store ID (sandbox or live)             |
| `SSLCOMMERZ_STORE_PASSWORD` | SSLCommerz store password                         |
| `ENCRYPTION_KEY`            | Exactly **64 hexadecimal characters** (32 bytes)  |

Generate a suitable `ENCRYPTION_KEY`:

```bash
openssl rand -hex 32
```

Or with Node.js:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

> The app validates `ENCRYPTION_KEY` at startup and refuses to run if it is missing or not 64 hex characters. Never commit the real `.env` file.

### 3. Generate the Prisma client

```bash
npm run generate
```

This generates the client into `db/generated/prisma/` from `prisma/schema.prisma`.

### 4. Run database migrations

```bash
npm run migrate
```

For a fresh database, this creates and applies the initial migration. To apply existing migrations only:

```bash
npx prisma migrate deploy
```

### 5. Start the app

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

- `/` — public landing page
- `/access` — sign in with Google
- `/console` — authenticated dashboard (redirects to your default team)

### 6. Open Prisma Studio

```bash
npx prisma studio
```

The default URL is `http://localhost:5555`.

### 7. Build for production

```bash
npm run build
npm start
```

## Routes

| Route                       | Description                                 |
| --------------------------- | ------------------------------------------- |
| `/`                         | Public landing page                         |
| `/access`                   | Google sign-in                              |
| `/console`                  | Auth check and redirect to the default team |
| `/console/[team]`           | Projects for a team                         |
| `/console/[team]/[project]` | Environment editor                          |
| `/console/[team]/settings`  | Team name and member management             |
| `/console/upgrade`          | FREE / PRO pricing and checkout             |
| `/api/auth/[...all]`        | better-auth handler                         |
| `/api/payment/success`      | SSLCommerz success callback                 |
| `/api/payment/fail`         | SSLCommerz failure callback                 |
| `/api/payment/cancel`       | SSLCommerz cancellation callback            |
| `/api/plan`                 | Returns the available plans as JSON         |

## How Encryption Works

`src/lib/encryption.ts` encrypts each environment payload before it is written to the database:

1. A fresh 12-byte initialization vector (IV) is generated for every encryption.
2. The plaintext is encrypted with **AES-256-GCM**.
3. The ciphertext, IV, authentication tag, and a version number are stored as a JSON string in `ENVStore.value`.
4. When a project is read, the value is decrypted server-side before being returned to the UI.

This means the database stores ciphertext, not plaintext environment values. The `ENCRYPTION_KEY` is the single master key for the current implementation.

> **Upgrading an existing database:** records written before encryption was introduced must be re-saved through the app (or migrated) because the current reader expects the encrypted JSON payload format.

## Plans

| Plan     | Price          | Limits                                                   |
| -------- | -------------- | -------------------------------------------------------- |
| **FREE** | BDT 0          | Up to 2 teams, 2 projects, 1 member per team             |
| **PRO**  | BDT 50 / month | Unlimited teams, projects, and members; premium features |

Payments are handled through SSLCommerz. The current PRO price is an early-adopter price and may be adjusted after the pilot.

## Scripts

| Command             | Description                              |
| ------------------- | ---------------------------------------- |
| `npm run dev`       | Start the development server             |
| `npm run build`     | Build for production                     |
| `npm start`         | Run the production build                 |
| `npm run lint`      | Lint the codebase                        |
| `npm run generate`  | Generate the Prisma client               |
| `npm run migrate`   | Create and apply a development migration |
| `npx prisma studio` | Open the database UI                     |

## Security Notes

- Environment values are encrypted at rest with AES-256-GCM.
- The real `.env` file is ignored by Git; `.env.example` is safe to commit.
- The app fails fast if `ENCRYPTION_KEY` is missing or malformed.
- Team membership is required to access a team's projects.
- Project editing, deletion, and environment save controls are currently shown only to the team owner in the UI.

<!--## Roadmap

- [ ] Project-level RBAC: `OWNER`, `MAINTAINER`, `VIEWER`
- [ ] Environment-scoped permissions and production safeguards
- [ ] Audit log for sensitive actions
- [ ] Encryption key rotation and versioned key management
- [ ] REST API with scoped tokens
- [ ] CLI (`envlocker pull`, `envlocker push`, `envlocker run`)
- [ ] Automated tests and CI checks-->

## Creator

Built with 🧡 by **Mahmood Hassan Rameem** — Founder & Owner of **ROL Studio Bangladesh**, a **Full Stack developer** from Dhaka, Bangladesh.

- Website: [rameem.netlify.app](https://rameem.netlify.app/)
- GitHub: [@rameem2003](https://github.com/rameem2003)
- LinkedIn: [Mahmood Hassan Rameem](https://www.linkedin.com/in/mahmood-hassan-rameem/)
