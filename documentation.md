# ENV Locker

### Project Proposal — Secure, Zero-Subscription Environment Variable Management for Small Development Teams

| Field | Detail |
| --- | --- |
| **Startup name** | ENV Locker |
| **Tagline** | One encrypted home for every `.env` secret your team ships. |
| **Proposal version** | 1.0 |
| **Prepared by** | Mahmood Hassan Rameem — solo developer (no additional team members) |
| **Base location** | Dhaka, Bangladesh |
| **Proposed build window** | 5 weeks |
| **Current stage** | Working prototype with authentication, teams, projects, environment tabs, and subscription scaffolding |

---

## SECTION 2: STARTUP INFORMATION

### 1. Startup Name

**ENV Locker**

A short, memorable name that communicates the core promise: environment variables and secrets are locked in one secure place instead of being scattered across laptops, chat threads, and forgotten `.env` files.

---

### 2. Problem Identification

#### What is the problem?

Every modern software project depends on environment variables: database URLs, API keys, payment credentials, JWT secrets, SMTP passwords, and third-party tokens. In most small teams, these values live in local `.env` files that are deliberately excluded from Git. The result is a fragile, invisible system:

- Secrets are copied through WhatsApp, Slack, email, screenshots, and shared notes.
- Each developer keeps a slightly different `.env` file, so development, preview, and production drift apart silently.
- A new teammate cannot onboard until someone manually sends them the "right" values.
- A leaked secret is difficult to trace because there is no central access log or version history.
- Rotating a key requires manually updating every developer's machine and every deployment target.
- Teams either accept this risk or pay for enterprise secret managers that are priced and designed for large organizations.

The problem is not that teams lack a place to type secrets. The problem is that they lack a **secure, simple, affordable source of truth** that fits the way small teams actually work.

#### Who experiences this problem?

- **Solo developers and freelancers** who manage multiple client projects and need a reliable place to store and retrieve credentials.
- **Small product teams (2–15 people)** that share projects but cannot justify enterprise secret-management pricing.
- **Early-stage startups** that need production-grade security without hiring a dedicated DevOps or security team.
- **Software agencies** that hand projects between developers, contractors, and clients.
- **Open-source maintainers** who need to distribute configuration safely to contributors.
- **Student and bootcamp teams** building capstone projects with real API keys for the first time.

#### Why is it important to solve?

- **Security:** Leaked secrets are one of the most common causes of cloud bill explosions, data breaches, and compromised third-party accounts.
- **Reliability:** Configuration drift between `DEV`, `PREVIEW`, and `PRODUCTION` causes deployments to fail and creates "works on my machine" debugging cycles.
- **Onboarding speed:** A central, permissioned secret store reduces new-developer setup from hours of back-and-forth to minutes.
- **Accountability:** Access logs and role-based permissions make it clear who viewed or changed a production secret, and when.
- **Cost fairness:** Small teams should not have to choose between insecure `.env` files and enterprise tools priced per seat. Affordable, localized, security-first tooling closes that gap.

---

### 3. Target Customers

#### Who are the target customers/users?

**Primary customers**

1. **Small software teams (2–15 developers)** building web and mobile products.
2. **Early-stage startups** that need secure configuration management without a dedicated security engineer.
3. **Freelancers and agencies** managing credentials across multiple client projects.
4. **Open-source maintainers** who need a controlled way to share configuration with contributors.

**Secondary customers**

5. **University capstone and bootcamp teams** working with real third-party APIs.
6. **Small and medium businesses** modernizing internal tools and moving away from shared spreadsheets.
7. **DevOps consultants** who want a lightweight, self-hostable secret manager for clients.

#### Where are they located or what group do they belong to?

- **Beachhead market:** Bangladesh and South Asia, starting with Dhaka-based startups, agencies, and developer communities.
- **Expansion market:** Global English-speaking indie developers and small remote teams.
- **Community groups:** University computer-science clubs, hackathon participants, open-source communities, and freelance developer networks.

The product is designed to be globally usable, but the first go-to-market focus is local: **Bangladeshi developers and small teams** who are underserved by dollar-priced, per-seat secret-management tools and who need local payment methods such as SSLCommerz and BDT pricing.

---

### 4. Proposed Solution and Uniqueness

#### Describe your proposed solution

**ENV Locker** is a web-based environment variable and secret manager built for small teams. It gives every project a single, encrypted source of truth for configuration across three isolated environments: `DEV`, `PREVIEW`, and `PRODUCTION`.

A team creates a workspace, adds projects, and stores secrets as key-value pairs. Developers can paste an existing `.env` file, edit values row by row, copy the active environment back to their clipboard, and save changes without leaving the browser. Behind the interface, every secret is encrypted before it reaches the database, and every action is checked against the user's project-level role.

The product is intentionally narrower than enterprise platforms: it focuses on the workflow small teams actually need — **store, organize, isolate, permission, and retrieve secrets** — and does it with a clean interface, a free tier, and local payment support.

#### What makes your solution useful or different from existing alternatives?

1. **Security is the default, not an add-on.** Secrets are encrypted at rest with authenticated encryption. The database never stores plaintext environment values.
2. **Project-level RBAC.** Instead of a single "member" role, each project has `OWNER`, `MAINTAINER`, and `VIEWER` roles with server-side enforcement on every read and write.
3. **True environment isolation.** `DEV`, `PREVIEW`, and `PRODUCTION` are separate encrypted records with separate access rules, not just labels on the same data. Production writes are restricted and auditable.
4. **Zero-subscription-first business model.** The stack runs on free tiers (Neon PostgreSQL, Vercel/self-hosting, better-auth), so the free plan is genuinely usable and the paid plan stays affordable.
5. **Local payment and pricing.** SSLCommerz integration and BDT pricing make the paid plan accessible to Bangladeshi teams that cannot easily use dollar-billed SaaS.
6. **Paste-first developer experience.** Teams can migrate from an existing `.env` file in seconds, without writing scripts or changing their deployment workflow.
7. **Self-hostable by design.** Teams that cannot send secrets to a third-party SaaS can run their own instance.
8. **API-ready architecture.** The service layer is structured so a REST API and CLI can be added without rewriting the application logic.

#### Main features planned for the MVP

1. **Secret encryption at rest.** Every environment value is encrypted with AES-256-GCM before storage using envelope encryption: a per-project data encryption key (DEK) encrypts the secret, and a master key encryption key (KEK) protects the DEK. Ciphertext, IV, authentication tag, and key version are stored separately. Key rotation and re-wrapping are supported without re-entering secrets.
2. **Project-level role-based access control (RBAC).** A new project membership model introduces `OWNER`, `MAINTAINER`, and `VIEWER` roles. Permissions are enforced server-side in every server action and API route, not only hidden in the UI. Owners manage members and production access; Maintainers manage non-production environments; Viewers have read-only access with production values masked by default.
3. **Environment isolation (`DEV`, `PREVIEW`, `PRODUCTION`).** Each project stores one encrypted record per environment with a unique constraint on `(project_id, mode)`. Environment-scoped permissions prevent a Maintainer from accidentally changing production. Production changes require an explicit confirmation and are recorded in an audit log.
4. **Developer access layer — REST API + CLI (MVP stretch / Phase 2).** A token-authenticated REST API under `/api/v1` exposes scoped environment operations (`env:read`, `env:write`). A thin CLI wraps the API for commands such as `envlocker pull`, `envlocker push`, and `envlocker run`. This is designed as an additive layer on top of the same service functions used by the web app, so the security model stays consistent across every client.

#### Permission model

| Capability | Viewer | Maintainer | Owner |
| --- | --- | --- | --- |
| View project metadata | Yes | Yes | Yes |
| Read `DEV` / `PREVIEW` secrets | Yes | Yes | Yes |
| Read `PRODUCTION` secrets | Masked by default | Yes | Yes |
| Create / update `DEV` / `PREVIEW` secrets | No | Yes | Yes |
| Create / update `PRODUCTION` secrets | No | No | Yes |
| Manage project members and roles | No | No | Yes |
| Delete project | No | No | Yes |
| Rotate project encryption key | No | No | Yes |
| View audit log | No | Yes | Yes |

---

### 5. Feasibility of the Idea

#### What technologies or tools might you use?

| Layer | Technology | Why it fits |
| --- | --- | --- |
| Framework | **Next.js 16** (App Router, Server Actions, Route Handlers) | Already used by the prototype; supports both the web UI and the future REST API in one codebase. |
| Language | **TypeScript** | Type-safe permission checks, crypto boundaries, and API contracts. |
| UI | **React 19**, **Tailwind CSS v4**, **shadcn/ui** | Fast, consistent interface for project and environment management. |
| Database | **PostgreSQL** (Neon free tier) | Relational model for teams, projects, memberships, and encrypted secrets. |
| ORM | **Prisma 7** with `@prisma/adapter-pg` | Typed schema, migrations, and safe data access. |
| Authentication | **better-auth** with Google OAuth | Already implemented; supports session-based web access and can be extended with API tokens. |
| Encryption | **Node.js `crypto`** (AES-256-GCM) + envelope encryption | Authenticated encryption with per-project keys and key versioning. |
| Validation | **Zod** | Validate API payloads, role changes, and environment input. |
| Testing | **Vitest** (unit/integration) + **Playwright** (end-to-end) | Verify crypto round-trips, permission boundaries, and critical user flows. |
| Payments | **SSLCommerz** (already integrated) | Local BDT payments for the PRO plan. |
| Deployment | **Vercel** or self-hosted Node.js | Low-cost hosting; self-hosting option for privacy-sensitive teams. |
| Tooling | **GitHub Actions**, ESLint, Prisma Studio | CI checks, linting, and database inspection. |

#### Can the core features be developed within five weeks? Briefly explain.

**Yes.** The project is not starting from zero. The existing prototype already has Google authentication, team creation, team membership, project CRUD, environment tabs (`DEV`, `PREVIEW`, `PRODUCTION`), row-by-row environment editing, paste-and-copy workflows, subscription plans, and SSLCommerz payment scaffolding. The five-week work is therefore a **security and architecture upgrade**, not a full rebuild.

The three core MVP features are well-scoped for a solo developer:

- **Encryption at rest** is a focused server-side module plus a Prisma migration and a backfill path for existing records.
- **Project RBAC** is a new membership table, a permission matrix, and a reusable authorization guard applied to existing server actions.
- **Environment isolation** is a schema constraint plus environment-aware permission checks and production safeguards.

The main engineering risk is not building the features; it is applying them consistently across every existing read and write path. That risk is manageable with a checklist-driven audit, unit tests for the permission matrix, and end-to-end tests for the critical flows. The REST API and CLI are scoped as an additive stretch layer, built on the same service functions, so they do not block the core security deliverables.

#### Five-week delivery plan (solo developer)

| Week | Focus | Deliverables |
| --- | --- | --- |
| **Week 1** | Encryption foundation | `crypto` service with AES-256-GCM envelope encryption; schema fields for ciphertext, IV, auth tag, key version, and wrapped DEK; migration and backfill plan; unit tests for encrypt/decrypt/rotate. |
| **Week 2** | Project RBAC | `ProjectMember` model with `OWNER`, `MAINTAINER`, `VIEWER`; permission matrix; server-side authorization guard; member-management UI; tests for every role boundary. |
| **Week 3** | Environment isolation | Unique `(project_id, mode)` constraint; environment-scoped permissions; production write confirmation; audit log for sensitive actions; migration of existing environment rows. |
| **Week 4** | Integration and hardening | Apply encryption and authorization to every server action; remove plaintext fallbacks; test data migration; security review; fix permission and encryption edge cases; lint and type checks. |
| **Week 5** | Verification and launch readiness | End-to-end tests; UX polish; onboarding and documentation; deployment; demo script. Stretch: read-only REST API token model and a `envlocker pull` CLI proof of concept. |

#### Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| Existing plaintext data cannot be migrated safely | Write a one-time backfill script that encrypts values in batches and verifies round-trip decryption before deleting plaintext columns. |
| A server action or API route misses an authorization check | Centralize checks in a single `requireProjectRole()` guard; add a test that enumerates every action and asserts the guard is present. |
| Master key management is mishandled | Keep the KEK out of the repository, load it from environment/KMS, document rotation, and fail closed if the key is missing or malformed. |
| Production secrets are changed accidentally | Require Owner role, explicit confirmation, and an audit-log entry for production writes. |
| Scope creep from CLI/API work | Treat the CLI/API as an additive stretch layer; the core security features are the release gate. |
| Solo-developer time pressure | Freeze non-essential UI work during Weeks 1–4; use the existing prototype as the baseline and prioritize tests over new screens. |

#### Definition of done for the MVP

- No environment value is stored in plaintext anywhere in the database.
- Every project has at least one Owner, and every secret read/write is checked against the caller's project role.
- `DEV`, `PREVIEW`, and `PRODUCTION` values are stored and accessed independently.
- A Viewer cannot modify secrets; a Maintainer cannot modify production; an Owner can do both.
- Existing projects can be migrated without data loss.
- The critical flows pass automated tests: create project, add member, assign role, save encrypted secret, read secret, rotate key, and deny unauthorized access.

---

## SECTION 3: ADDITIONAL INFORMATION

### Are there similar websites, apps, or competitors?

Yes. The market has strong incumbents, but most are optimized for larger organizations, cloud-native enterprises, or per-seat SaaS pricing.

| Competitor | Strength | Gap ENV Locker can fill |
| --- | --- | --- |
| **Doppler** | Polished developer experience and broad integrations. | Per-seat SaaS pricing; less accessible for small teams and local payment markets. |
| **Infisical** | Open-source, feature-rich, self-hostable. | Heavier setup and a broader surface area than a small team needs for a first secret manager. |
| **HashiCorp Vault** | Extremely powerful and widely trusted in enterprise environments. | High operational complexity; requires dedicated platform/security knowledge. |
| **AWS Secrets Manager / GCP Secret Manager / Azure Key Vault** | Deep cloud integration and managed security. | Cloud lock-in, per-secret/per-operation pricing, and IAM complexity for small teams. |
| **1Password Secrets Automation / EnvKey** | Trusted password-management brand and developer-friendly access. | Per-user pricing and a general-purpose focus rather than a project/environment-first workflow. |
| **Vercel Environment Variables** | Zero setup for Vercel-hosted projects. | Tied to one hosting provider; limited cross-provider project RBAC and environment governance. |
| **Plain `.env` files** | Free, familiar, and universally supported. | No central source of truth, no access control, no audit trail, and high leakage risk. |

**ENV Locker's position:** the security-first, affordable, local-payment alternative for small teams — simpler than Vault, cheaper than per-seat SaaS, and safer than shared `.env` files.

### How might your startup generate revenue or sustain itself?

ENV Locker uses a **freemium model with a low-cost PRO plan**, supported by a deliberately low infrastructure cost base.

**Current plan structure in the prototype**

| Plan | Price | Limits | Target user |
| --- | --- | --- | --- |
| **FREE** | BDT 0 | Up to 2 teams, 2 projects, 1 member per team | Solo developers, students, and teams evaluating the product |
| **PRO** | BDT 50 / month | Unlimited teams, projects, and members; premium features | Small teams and agencies that need collaboration and production safeguards |

**Revenue streams**

1. **PRO subscriptions** via SSLCommerz, with monthly and annual billing. The current BDT 50/month price is an early-adopter price; after pilot validation, a team tier in the BDT 199–499/month range can support unlimited members, audit logs, and API access.
2. **Team / Business tier** for agencies and startups that need advanced RBAC, audit exports, priority support, and higher API limits.
3. **Self-hosted license** for organizations that cannot store secrets in a third-party cloud.
4. **API and CLI add-on** for teams that want CI/CD integration, scoped machine tokens, and automated environment sync.
5. **Onboarding and migration services** for agencies moving multiple client projects from shared `.env` files.

**Why it can sustain itself**

- The stack runs on free or low-cost tiers: Neon PostgreSQL, Vercel/self-hosted Next.js, and better-auth.
- Marginal cost per small team is low because secrets are small text records and the application is stateless.
- The free tier acts as a real product trial rather than a crippled demo, which supports word-of-mouth adoption in local developer communities.
- A self-hosted option creates a path to revenue from privacy-sensitive customers without requiring the same hosting cost as a fully managed SaaS.

---

## SECTION 4: TEAM CONTRIBUTION

> **Team composition note:** ENV Locker is a **solo-developer project**. There is no second team member. The table below reflects the actual team composition and assigns all development, testing, and presentation responsibilities to the single team leader.

| Team member | Expected responsibilities |
| --- | --- |
| **Student 1 (Team Leader)** — Mahmood Hassan Rameem | **Sole developer and project lead.** Responsible for the complete project lifecycle: problem research and requirements; product and database architecture; Prisma schema design and migrations; backend server actions and authorization; encryption at rest and key-management implementation; project RBAC and environment isolation; UI/UX implementation; REST API/CLI foundation; unit, integration, and end-to-end testing; deployment; documentation; and presentation/demo delivery. |
| **Student 2 (Team Member)** | **Not applicable — solo team.** No second student is enrolled in this project. All responsibilities listed for Student 1 are carried out by the solo developer. If a second member joins later, the intended division would be: Student 1 owns core development and security, while Student 2 supports testing, documentation, and presentation. |

---

## SECTION 5: DECLARATION

We confirm that this proposal represents our team's startup idea. We understand that we are expected to develop a working MVP, maintain project documentation, and present the project as part of **CSE 3292**.

> **Solo team note:** This declaration is made by the sole member of the team. Student 2 is not enrolled in this project; therefore, the second signature line is marked **not applicable**.

**Student 1 signature:** ______________________________

**Student 1 name:** Mahmood Hassan Rameem

**Student 2 signature:** ______________________________ *(N/A — solo team)*

**Submission date:** **10 November 2026**

---

## Appendix A: Current Project Status (Codebase Analysis)

The existing prototype is a solid foundation. The proposal deliberately builds on what already works rather than replacing it.

| Area | Already implemented | Gap addressed by this proposal |
| --- | --- | --- |
| Authentication | Google OAuth via better-auth; automatic default team and FREE subscription on first login | API tokens for CLI/automation |
| Teams | Create teams, invite existing users by email, remove members, owner protection | Project-scoped roles instead of team-level `MEMBER`/`OWNER` only |
| Projects | Create, edit, delete, slug generation, team-scoped access checks | Project-level membership and permission matrix |
| Environment variables | `DEV`, `PREVIEW`, `PRODUCTION` tabs; paste `.env`; row editing; copy to clipboard; save/update | Encryption at rest; unique environment isolation; production safeguards; audit log |
| Database | Prisma 7 schema with `User`, `Team`, `TeamMember`, `Project`, `ENVStore`, `Subscription`, auth models | Encrypted secret fields, `ProjectMember`, audit log, API token model |
| Billing | FREE/PRO plans, plan limits, upgrade pages, SSLCommerz initiation and success callback | Pricing validation and team-tier packaging |
| Security | Session-based access checks on server actions | Centralized authorization guard, encryption, key management, rate limiting, audit trail |
| Developer access | None | REST API + CLI (stretch / Phase 2) |

### Key technical observations from the current code

- `ENVStore.value` is currently a plain `String`. This is the most important security gap and the primary target of Week 1.
- The `Role` enum currently contains only `MEMBER` and `OWNER` at the team level. Project-level RBAC requires a separate `ProjectMember` model so a user can be an Owner of one project and a Viewer of another.
- Environment modes exist as an enum, but there is no unique constraint on `(project_id, mode)`. The application currently searches for the first matching row. A unique constraint makes isolation explicit and prevents duplicate environment records.
- Authorization logic is repeated across server actions. Centralizing it in a single guard is both a security improvement and a maintainability win.
- The payment flow is already wired, which means the business model can be demonstrated without additional integration work.

---

## Appendix B: Success Metrics for the Five-Week MVP

| Metric | Target |
| --- | --- |
| Plaintext secrets in the database | 0 |
| Server actions and API routes covered by authorization checks | 100% |
| Role-boundary test cases passing | 100% |
| Encryption/decryption round-trip tests passing | 100% |
| Existing project data migrated without loss | 100% |
| Time to onboard a new developer to a project | Under 5 minutes |
| Pilot teams using the product | 5–10 teams |
| Paying teams by the end of the pilot | 3–5 teams |

---

## Appendix C: Scope Guardrails

To keep the five-week build realistic for a solo developer, the MVP deliberately excludes:

- Mobile applications.
- Enterprise SSO / SAML.
- Multi-region replication.
- A full CI/CD marketplace of integrations.
- Advanced billing automation beyond the existing SSLCommerz flow.
- A fully polished CLI with every command; the MVP includes the API-ready service layer, a thin `pull` proof of concept is a stretch goal, and the complete CLI is the next milestone.

These exclusions protect the security-critical core: **encrypted secrets, project RBAC, and isolated environments**.

---

## Conclusion

ENV Locker addresses a real, recurring, and expensive problem for small development teams: secrets are scattered, shared insecurely, and impossible to audit. The existing prototype already proves the core workflow. The five-week plan upgrades that prototype into a security-first product with **encryption at rest, project-level RBAC, and true environment isolation**, while laying the foundation for a REST API and CLI.

The result is a startup that is technically credible, scoped for a solo developer, and positioned against competitors on the dimensions that matter most to its first customers: **security, simplicity, and affordability**.
