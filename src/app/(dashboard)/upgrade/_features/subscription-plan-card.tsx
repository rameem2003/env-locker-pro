"use client";
import React from "react";
import { PricePlanType } from "@/lib/price-plan";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const SubscriptionPlanCard = ({
  plan,
  onClick,
}: {
  plan: PricePlanType;
  onClick: (type: "FREE" | "PRO" | "ENTERPRISE") => void;
}) => {
  return (
    <>
      {plan.popular ? (
        <div className={` w-full lg:w-6/12 gap-0`}>
          <div className="w-full py-2 px-6 bg-green-600">
            <h4 className=" font-bold text-base font-mono">Popular</h4>
          </div>
          <Card className={`w-full gap-0`}>
            <Badge className=" px-8">{plan.planType}</Badge>
            <CardHeader className=" text-4xl font-bold mt-4">
              {plan.title}
            </CardHeader>

            <CardContent>
              <p className=" text-sm text-gray-400 mt-2">{plan.description}</p>
              <div className=" mt-8">
                <span className=" text-7xl">{plan.price}</span>/{" "}
                <span>{plan.currency}</span>.{" "}
                <span className=" text-gray-400">
                  {plan.subscriptionPeriod}
                </span>
              </div>
              <ul className=" mt-8">
                {plan.fetures.map((f, index) => (
                  <li key={index} className=" text-white mb-2 text-sm">
                    {index + 1}) {f}
                  </li>
                ))}
              </ul>
            </CardContent>

            <CardFooter>
              {plan.planType == "FREE" ? (
                <Button
                  children={<Link href="/">Start For Free</Link>}

                  className="bg-green-500 hover:bg-green-600  text-black w-full cursor-pointer mt-4"
                ></Button>
              ) : (
                <Button
                  onClick={() =>
                    onClick(plan.planType as "FREE" | "PRO" | "ENTERPRISE")
                  }
                  className="bg-green-500 hover:bg-green-600  text-black w-full cursor-pointer mt-4"
                >
                  Upgrade to PRO
                </Button>
              )}
            </CardFooter>
          </Card>
        </div>
      ) : (
        <Card className={`w-full lg:w-6/12 gap-0`}>
          <Badge className=" px-8">{plan.planType}</Badge>
          <CardHeader className=" text-4xl font-bold mt-4">
            {plan.title}
          </CardHeader>

          <CardContent>
            <p className=" text-sm text-gray-400 mt-2">{plan.description}</p>
            <div className=" mt-8">
              <span className=" text-7xl">{plan.price}</span>/{" "}
              <span>{plan.currency}</span>.{" "}
              <span className=" text-gray-400">{plan.subscriptionPeriod}</span>
            </div>
            <ul className=" mt-8">
              {plan.fetures.map((f, index) => (
                <li key={index} className=" text-white mb-2 text-sm">
                  {index + 1}) {f}
                </li>
              ))}
            </ul>
          </CardContent>

          <CardFooter>
            {plan.planType == "FREE" ? (
              <Button
                children={<Link href="/">Start For Free</Link>}

                className="bg-green-500 hover:bg-green-600  text-black w-full cursor-pointer mt-4"
              ></Button>
            ) : (
              <Button
                onClick={() =>
                  onClick(plan.planType as "FREE" | "PRO" | "ENTERPRISE")
                }
                className="bg-green-500 hover:bg-green-600  text-black w-full cursor-pointer mt-4"
              >
                Upgrade to PRO
              </Button>
            )}
          </CardFooter>
        </Card>
      )}
    </>
  );
};

export default SubscriptionPlanCard;
