"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { PricePlanType } from "@/lib/price-plan";

const SubscriptionPlanCard = ({
  plan,
  onClick,
}: {
  plan: PricePlanType;
  onClick: (type: "FREE" | "PRO" | "ENTERPRISE") => void;
}) => {
  const cardClass = plan.popular
    ? "relative flex w-full flex-col rounded-lg border border-emerald-400/30 bg-background p-6 shadow-lg shadow-emerald-950/10 sm:p-8"
    : "flex w-full flex-col rounded-lg border border-border bg-background p-6 sm:p-8";

  return (
    <article className={cardClass}>
      {plan.popular && (
        <span className="absolute -top-3 right-6 rounded-full bg-emerald-400 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-black">
          Popular
        </span>
      )}

      <p
        className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${
          plan.popular ? "text-emerald-300" : "text-muted-foreground"
        }`}
      >
        {plan.planType} · {plan.title}
      </p>
      <h2 className="mt-2 font-heading text-2xl">
        {plan.planType === "FREE" ? "A good place to start" : "Room to grow"}
      </h2>
      <p className="mt-3 text-sm text-muted-foreground">{plan.description}</p>

      <p className="mt-8">
        <span className="font-heading text-5xl">৳{plan.price}</span>
        <span className="ml-2 text-sm text-muted-foreground">
          {plan.currency} / month
        </span>
      </p>

      <ul className="mt-8 flex-1 space-y-3 text-sm text-muted-foreground">
        {plan.fetures.map((feature, index) => (
          <li key={index} className="flex items-start gap-2.5">
            <Check className="mt-0.5 size-4 shrink-0 text-emerald-400" />
            {feature}
          </li>
        ))}
      </ul>

      {plan.planType === "FREE" ? (
        <Link
          href="/console"
          className="mt-8 inline-flex h-11 items-center justify-center rounded-md border border-border px-5 text-xs font-semibold uppercase tracking-widest transition hover:bg-card"
        >
          Start for free
        </Link>
      ) : (
        <button
          type="button"
          onClick={() =>
            onClick(plan.planType as "FREE" | "PRO" | "ENTERPRISE")
          }
          className="mt-8 cursor-pointer inline-flex h-11 w-full items-center justify-center rounded-md bg-primary px-5 text-xs font-semibold uppercase tracking-widest text-primary-foreground transition hover:opacity-85"
        >
          Upgrade to PRO
        </button>
      )}
    </article>
  );
};

export default SubscriptionPlanCard;
