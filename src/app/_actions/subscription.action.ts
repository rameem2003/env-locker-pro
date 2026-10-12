"use server";
import { auth } from "@/lib/auth";
import { initiatePayment } from "@/lib/payment-gateway";
import { pricePlans } from "@/lib/price-plan";
import prisma from "@/lib/prisma";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const checkSubscription = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/access");
  }

  const user = session.user;

  // return the subscription object from the user
  const subscription = await prisma.subscription.findFirst({
    where: {
      userId: user.id,
    },
  });

  return subscription;
};

export const perchaseSubscription = async (
  planType: "FREE" | "PRO" | "ENTERPRISE",
) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/access");
  }

  const user = session.user;

  let getPlan = pricePlans.find((plan) => plan.planType === planType);

  let payment = await initiatePayment(
    getPlan?.price,
    getPlan?.currency,
    user.id,
    user.name,
    user.email,
  );

  return payment;
};

export const updateSubscriptionStatus = async (userId: string) => {
  // const session = await auth.api.getSession({
  //   headers: await headers(),
  // });

  // // if (!session) {
  // //   redirect("/access");
  // // }

  // const user = session.user;

  // // update the subscription planType PRO to FREE and
  // add expired date for 1 month from now
  await prisma.subscription.update({
    where: {
      userId,
    },
    data: {
      planType: "PRO",
      expiredAt: new Date(new Date().setMonth(new Date().getMonth() + 1)),
    },
  });
};
