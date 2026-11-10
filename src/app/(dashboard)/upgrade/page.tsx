"use client";
import { perchaseSubscription } from "@/app/_actions/subscription.action";
import ShowSubscriptionWarning from "@/components/show-subscription-warning";
import { Badge } from "@/components/ui/badge";
import { pricePlans } from "@/lib/price-plan";
import SubscriptionPlanCard from "./_features/subscription-plan-card";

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
    <main className=" py-3 px-6 min-h-screen flex items-center justify-center">
      <section className=" max-w-250 mx-auto px-2 lg:p-0">
        <section className=" w-full text-center mb-10">
          <Badge variant="destructive" className=" mb-2 font-bold text-sm">
            Pricing Plans
          </Badge>
          <h1 className=" text-4xl font-bold text-white font-heading">
            Choose Your Plan
          </h1>
          <h3 className=" text-lg mt-5 font-medium text-gray-400 font-mono">
            Choose a plan that fits your needs and unlock the full potential of
            our platform. Upgrade to a premium plan for enhanced features and
            benefits.
          </h3>
        </section>

        <ShowSubscriptionWarning />

        <section className=" mt-10 flex flex-col gap-10 lg:gap-0 lg:flex-row flex-wrap justify-center items-center">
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
