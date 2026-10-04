"use client";
import { SubscriptionType } from "@/lib/types";
import React from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";

const CurrentPlan = ({ data }: { data: SubscriptionType | null }) => {
  if (data?.planType == "FREE") {
    return (
      <Card className="  gap-2 p-3 border-2 rounded-md border-green-500 bg-green-950">
        <p className=" text-sm text-green-500 font-bold">Current Plan: Free</p>

        <Button className="bg-green-500 hover:bg-green-600  text-black rounded-md mt-0">
          Upgrade to PRO
        </Button>
      </Card>
    );
  }

  if (data?.planType == "PRO") {
    return (
      <Card className=" p-3 border-2 rounded-md border-blue-500 bg-blue-950">
        <p className=" text-sm text-blue-500 font-bold">Current Plan: Pro</p>
        <p>Expires at: ${data.expiredAt?.toLocaleDateString()}</p>
      </Card>
    );
  }

  return <Card></Card>;
};

export default CurrentPlan;
