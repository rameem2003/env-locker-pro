import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronRight,
  Code2,
  Copy,
  Fingerprint,
  Layers3,
  LockKeyhole,
  ShieldCheck,
  UsersRound,
  Variable,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { pricePlans } from "@/lib/price-plan";
import InstallPWA from "@/components/install-pwa";
import HomePageMenu from "@/components/HomePageSideMenu";

const features = [
  {
    icon: LockKeyhole,
    number: "01",
    title: "Encrypted before storage",
    description:
      "Environment values are encrypted with AES-256-GCM before they are saved. Each encryption uses a fresh, random initialization vector, and an authentication tag helps detect tampering.",
  },
  {
    icon: Layers3,
    number: "02",
    title: "Every environment, in sync",
    description:
      "Separate DEV, PREVIEW, and PRODUCTION values for each project. Find the right configuration without second-guessing a file name.",
  },
  {
    icon: UsersRound,
    number: "03",
    title: "Built for the whole team",
    description:
      "Organize work by team, bring collaborators into the same source of truth, and leave copy-paste handoffs behind.",
  },
];

const envRows = [
  ["DATABASE_URL", "postgresql://••••••••••••••••", "secret"],
  ["AUTH_SECRET", "••••••••••••••••••••••••", "secret"],
  ["NEXT_PUBLIC_APP_URL", "https://app.acme.dev", "public"],
  ["STRIPE_WEBHOOK_SECRET", "••••••••••••••••••••••••", "secret"],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-5 sm:px-10 lg:px-12">
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label="ENV Locker home"
        >
          <span className="flex size-9 items-center justify-center rounded-md border border-border bg-card text-foreground">
            <LockKeyhole className="size-4" />
          </span>
          <span className="font-heading text-lg font-semibold tracking-tight">
            ENV Locker<span className="text-muted-foreground">.</span>
          </span>
        </Link>
        <nav
          className="hidden items-center gap-8 text-sm text-muted-foreground lg:flex"
          aria-label="Main navigation"
        >
          <a className="transition hover:text-foreground" href="#features">
            Features
          </a>
          <a className="transition hover:text-foreground" href="#workflow">
            How it works
          </a>
          <a className="transition hover:text-foreground" href="#pricing">
            Pricing
          </a>
          <a className="transition hover:text-foreground" href="#principles">
            Our approach
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/access"
            className="block px-3 py-2 text-sm text-white font-semibold transition hover:text-foreground"
          >
            SignIn
          </Link>
          <Link
            href="/console"
            className="hidden lg:inline-flex h-10 items-center gap-2 bg-primary px-4 text-xs font-semibold uppercase tracking-widest text-primary-foreground transition hover:opacity-85"
          >
            Open your locker <ArrowRight className="size-3.5" />
          </Link>
          <div className="block lg:hidden">
            <HomePageMenu />
          </div>
        </div>
      </header>

      <section className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-6 pb-24 pt-16 sm:px-10 sm:pt-24 lg:grid-cols-[1fr_0.92fr] lg:gap-16 lg:px-12 lg:pb-32 lg:pt-28">
        <div className="pointer-events-none absolute -left-64 top-12 size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.055),transparent_68%)]" />
        <div className="relative z-10">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3.5 py-2 text-[11px] font-medium tracking-wide text-muted-foreground">
            <ShieldCheck className="size-3.5 text-emerald-400" /> AES-256-GCM
            encryption for stored environment values
          </div>
          <h1 className="max-w-2xl font-heading text-5xl font-medium leading-[1.08] tracking-[-0.045em] sm:text-6xl lg:text-[4.65rem]">
            Your secrets belong{" "}
            <span className="text-muted-foreground">in one place.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            ENV Locker encrypts environment values before storage, then gives
            your team one workspace for the configuration behind every release.
            Keep project secrets organized, environments separate, and teammates
            on the same page.
          </p>
          <div className="mt-9 flex flex-col md:flex-row gap-3 ">
            <div className="flex flex-row gap-3   w-full md:w-8/12">
              <Link
                href="/console"
                className="inline-flex items-center justify-center gap-2 bg-primary w-1/2 py-3 px-3  text-xs font-semibold uppercase tracking-widest text-primary-foreground transition hover:opacity-85"
              >
                Get started <ArrowRight className="size-4" />
              </Link>
              <a
                href="#workflow"
                className="inline-flex items-center justify-center gap-2 border border-border w-1/2 py-3 px-3  text-xs font-semibold uppercase tracking-widest text-foreground transition hover:bg-card"
              >
                See how it works <ChevronRight className="size-4" />
              </a>
            </div>
            <div className=" w-full md:w-4/12">
              <InstallPWA />
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <Check className="size-3.5 text-emerald-400" /> Made for real team
              workflows
            </span>
            <span className="inline-flex items-center gap-2">
              <Check className="size-3.5 text-emerald-400" /> No more .env file
              chasing
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[570px] lg:ml-auto">
          <div className="absolute -inset-10 rounded-full bg-[radial-gradient(ellipse,rgba(255,255,255,0.07),transparent_68%)] blur-2xl" />
          <div className="relative overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-black/30">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-md bg-secondary text-foreground">
                  <Code2 className="size-4" />
                </div>
                <div>
                  <p className="text-sm font-medium">acme-platform</p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    Production environment
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/15 bg-emerald-400/5 px-2.5 py-1 text-[10px] font-medium tracking-wide text-emerald-300">
                <span className="size-1.5 rounded-full bg-emerald-400" /> SYNCED
              </span>
            </div>
            <div className="flex items-center gap-1 border-b border-border px-5 py-3">
              {[
                ["DEV", ""],
                ["PREVIEW", ""],
                ["PRODUCTION", "border-foreground text-foreground"],
              ].map(([name, active]) => (
                <span
                  key={name}
                  className={`border-b-2 px-3 py-2 text-[10px] font-semibold tracking-widest ${active || "border-transparent text-muted-foreground"}`}
                >
                  {name}
                </span>
              ))}
              <span className="ml-auto text-[10px] text-muted-foreground">
                4 variables
              </span>
            </div>
            <div className="px-5 py-2">
              {envRows.map(([key, value, kind], index) => (
                <div
                  key={key}
                  className={`grid grid-cols-[1fr_auto] items-center gap-3 py-4 ${index < envRows.length - 1 ? "border-b border-border/70" : ""}`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Variable className="size-3.5 shrink-0 text-muted-foreground" />
                      <span className="truncate font-mono text-[11px] font-medium">
                        {key}
                      </span>
                    </div>
                    <p className="mt-2 truncate pl-[22px] font-mono text-[11px] text-muted-foreground">
                      {value}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded border border-border px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-muted-foreground">
                      {kind}
                    </span>
                    <button
                      type="button"
                      aria-label={`Copy ${key}`}
                      className="rounded p-1.5 text-muted-foreground transition "
                    >
                      <Copy className="size-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-border bg-background/50 px-5 py-3 text-[10px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-3.5 text-emerald-400" /> Workspace
                access protected
              </span>
              <span>Updated just now</span>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 shadow-xl sm:flex">
            <span className="flex size-8 items-center justify-center rounded-full bg-secondary">
              <Fingerprint className="size-4" />
            </span>
            <span>
              <span className="block text-xs font-medium">
                One source of truth
              </span>
              <span className="mt-0.5 block text-[10px] text-muted-foreground">
                For every teammate
              </span>
            </span>
          </div>
        </div>
      </section>

      <div className="border-y border-border/80 bg-card/40">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-5 text-center sm:px-10 md:flex-row md:items-center md:justify-between md:text-left lg:px-12">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Less time managing config. More time building.
          </p>
          <div className="flex flex-wrap justify-center gap-x-7 gap-y-2 text-[11px] text-muted-foreground md:justify-end">
            <span>TEAM WORKSPACES</span>
            <span>PROJECT ORGANIZATION</span>
            <span>ENVIRONMENT SEPARATION</span>
          </div>
        </div>
      </div>

      <section
        id="features"
        className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-32"
      >
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            A better way to manage configuration
          </p>
          <h2 className="mt-5 font-heading text-3xl leading-tight tracking-tight sm:text-4xl">
            The small details behind every reliable release.
          </h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
            Environment variables are essential to your app. Managing them
            shouldn’t mean chasing files, guessing which value is current, or
            sharing secrets in a message.
          </p>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {features.map(({ icon: Icon, number, title, description }) => (
            <article
              key={number}
              className="group  border border-border bg-card/50 p-6 transition hover:border-foreground/20 hover:bg-card sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center border border-border bg-background">
                  <Icon className="size-4 text-muted-foreground" />
                </span>
                <span className="font-mono text-xs text-muted-foreground/60">
                  /{number}
                </span>
              </div>
              <h3 className="mt-8 font-heading text-xl">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="workflow" className="border-y border-border bg-card/30">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-10 md:grid-cols-2 md:items-center lg:px-12 lg:py-28">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              From scattered to shared
            </p>
            <h2 className="mt-5 font-heading text-3xl leading-tight tracking-tight sm:text-4xl">
              A familiar workflow, with a home for it.
            </h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
              Start with the `.env` values you already have. Group them by
              project, select an environment, and give your team a clear place
              to find what they need.
            </p>
            <Link
              href="/access"
              className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest transition hover:text-muted-foreground"
            >
              Bring your team in <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {[
              [
                "01",
                "Create a team workspace",
                "Give your people and projects a shared home.",
              ],
              [
                "02",
                "Add your project variables",
                "Paste existing .env content or edit values in place.",
              ],
              [
                "03",
                "Keep each environment clear",
                "Switch between DEV, PREVIEW, and PRODUCTION.",
              ],
              [
                "04",
                "Get back to building",
                "Find the right configuration when your team needs it.",
              ],
            ].map(([number, title, text]) => (
              <div
                key={number}
                className="flex gap-4 border border-border bg-background/70 p-4 sm:p-5"
              >
                <span className="pt-0.5 font-mono text-xs text-muted-foreground">
                  {number}
                </span>
                <div>
                  <h3 className="text-sm font-medium">{title}</h3>
                  <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="border-y border-border bg-card/30">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Straightforward pricing
            </p>
            <h2 className="mt-5 font-heading text-3xl leading-tight tracking-tight sm:text-4xl">
              Start small. Grow with your team.
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
              Choose the plan that fits how you work. Both plans include
              unlimited edits and revisions.
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2">
            {pricePlans.map((plan) => (
              <article
                key={plan.planType}
                className={`relative flex flex-col  border bg-background p-6 sm:p-8 ${
                  plan.popular
                    ? "border-emerald-400/30 shadow-lg shadow-emerald-950/10"
                    : "border-border"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 right-6  bg-emerald-400 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-black">
                    Popular
                  </span>
                )}
                <p
                  className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${plan.popular ? "text-emerald-300" : "text-muted-foreground"}`}
                >
                  {plan.planType} · {plan.title}
                </p>
                <h3 className="mt-2 font-heading text-2xl">{plan.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">
                  {plan.description}
                </p>
                <p className="mt-8">
                  <span className="font-heading text-5xl">{plan.price}</span>
                  <span className="ml-2 text-sm text-muted-foreground">
                    {plan.currency} / {plan.subscriptionPeriod.toLowerCase()}
                  </span>
                </p>
                <ul className="mt-8 flex-1 space-y-3 text-sm text-muted-foreground">
                  {plan.fetures.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/access"
                  className={`mt-8 inline-flex h-11 items-center justify-center gap-2 px-5 text-xs font-semibold uppercase tracking-widest transition ${
                    plan.popular
                      ? "bg-primary text-primary-foreground hover:opacity-85"
                      : "border border-border hover:bg-card"
                  }`}
                >
                  {plan.planType === "FREE"
                    ? "Start for free"
                    : `Sign up for ${plan.planType}`}
                  <ArrowRight className="size-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="principles"
        className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12 lg:py-28"
      >
        <div className="relative overflow-hidden border border-border bg-card px-7 py-12 sm:px-12 sm:py-16 lg:px-16">
          <div className="pointer-events-none absolute -right-24 -top-40 size-96 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.07),transparent_68%)]" />
          <div className="relative grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
            <div className="max-w-2xl">
              <div className="flex size-10 items-center justify-center  border border-border bg-background">
                <ShieldCheck className="size-4" />
              </div>
              <p className="mt-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                A tool should earn its place
              </p>
              <h2 className="mt-4 font-heading text-3xl leading-tight tracking-tight sm:text-4xl">
                Good infrastructure gets out of your way.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
                ENV Locker is built around a simple idea: teams should be able
                to manage the configuration they depend on without adding
                busywork to their day.
              </p>
            </div>
            <Link
              href="/console"
              className="inline-flex h-11 items-center justify-center gap-2  bg-primary px-5 text-xs font-semibold uppercase tracking-widest text-primary-foreground transition hover:opacity-85"
            >
              Get started <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-7 text-xs text-muted-foreground sm:px-10 md:flex-row md:items-center md:justify-between lg:px-12">
          <Link
            href="/"
            className="flex items-center gap-2 font-heading text-sm font-semibold text-foreground"
          >
            <LockKeyhole className="size-3.5" /> ENV Locker
            <span className="text-muted-foreground">.</span>
          </Link>
          <p>One secure home for the environment variables behind your apps.</p>
          <a
            href="https://rolstudiobangladesh.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-foreground"
          >
            <FaGithub className="size-3.5" /> Built by ROL Studio Bangladesh{" "}
            <ArrowDown className="size-3" />
          </a>
        </div>
      </footer>
    </main>
  );
}
