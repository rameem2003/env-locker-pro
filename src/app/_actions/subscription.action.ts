import { auth } from "@/lib/auth";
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
