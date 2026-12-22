"use client";
import { SubscriptionType } from "@/lib/types";
import React, { useEffect, useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import Link from "next/link";
import { SparklesIcon } from "lucide-react";
import { useRouter } from "next/navigation";

const CurrentPlan = ({ data }: { data: SubscriptionType | null }) => {
  const router = useRouter();
  const [expire, setExpire] = useState(false);

  useEffect(() => {
    const currentDate = new Date();
    const expiryDate = data?.expiredAt;

    if (!expiryDate) {
      setExpire(true);
      return;
    }
    if (expiryDate && currentDate > expiryDate) {
      setExpire(true);
    } else {
      setExpire(false);
    }
  }, []);

  if (data?.planType == "FREE") {
    return (
      <Card className="gap-2 p-3 border-2 rounded-md border-orange-500">
        <SparklesIcon className="text-orange-500" />
        <p className="text-lg text-orange-500 font-bold">Upgrade to Pro</p>
        <p className="text-xs text-orange-500">
          Upgrade to a premium plan for enhanced features and benefits.
        </p>
        <Button
          onClick={() => router.push("/console/upgrade")}
          className="bg-orange-500 hover:bg-orange-600 cursor-pointer  text-black rounded-md mt-0"
        >
          Upgrade to PRO
        </Button>
      </Card>
    );
  }

  if (data?.planType == "PRO") {
    return (
      <Card className=" p-3 border-2 rounded-md border-blue-500 bg-blue-950 gap-0">
        <p className=" text-lg text-blue-500 font-bold">Current Plan: Pro</p>
        {expire ? (
          <span className=" text-xs text-red-500">
            Your subscription has expired.
          </span>
        ) : (
          <p className=" text-xs">
            Expires at:{" "}
            {data.expiredAt?.toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}{" "}
            at{" "}
            {data.expiredAt?.toLocaleTimeString("en-US", {
              hour: "numeric",
              minute: "2-digit",
              hour12: true,
            })}
          </p>
        )}

        {expire && (
          <Button
            className="mt-2 bg-blue-500 hover:bg-blue-600  text-black rounded-md"
            children={<Link href="/upgrade">Upgrade Again</Link>}
          ></Button>
        )}
      </Card>
    );
  }

  return <></>;
};

export default CurrentPlan;
