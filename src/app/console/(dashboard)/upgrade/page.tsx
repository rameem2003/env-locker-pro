"use client";
import { perchaseSubscription } from "@/app/_actions/subscription.action";
import ShowSubscriptionWarning from "@/components/show-subscription-warning";
import { pricePlans } from "@/lib/price-plan";
import SubscriptionPlanCard from "./_features/subscription-plan-card";
import { Suspense } from "react";

const page = () => {
  const handlePerchaseSubscription = async (
    planType: "FREE" | "PRO" | "ENTERPRISE",
  ) => {
    let data = await perchaseSubscription(planType);

    if (data.success) {
      if (window) {
        window.location.href = data.url!;
      }
    } else {
      alert(data.message);
    }
  };

  return (
    <main className="min-h-screen bg-background px-6 py-16 text-foreground sm:px-10 lg:py-24">
      <section className="mx-auto max-w-6xl">
        <section className="mb-10 w-full text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Straightforward pricing
          </p>
          <h1 className="mt-5 font-heading text-3xl tracking-tight sm:text-4xl">
            Choose your plan
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            Start with the essentials, then make room for your whole team as
            your projects grow.
          </p>
        </section>

        <Suspense fallback={null}>
          <ShowSubscriptionWarning />
        </Suspense>

        <section className="mt-10 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2">
          {pricePlans.map((p, i) => (
            <SubscriptionPlanCard
              plan={p}
              key={i}
              onClick={handlePerchaseSubscription}
            />
          ))}
        </section>
      </section>
    </main>
  );
};

export default page;
