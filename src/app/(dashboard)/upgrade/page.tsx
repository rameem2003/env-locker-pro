"use client";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { pricePlans } from "@/lib/price-plan";
import { InfoIcon } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import React from "react";

const ShowWarning = ({ reason }: { reason: string }) => {
  if (reason == "team-limit-reached") {
    return (
      <Alert variant="destructive">
        <InfoIcon />
        <AlertTitle>Your team limit reached</AlertTitle>
        <AlertDescription>
          You have reached the maximum number of teams allowed for your current
          plan. Please upgrade to a higher plan to create more teams.
        </AlertDescription>
      </Alert>
    );
  } else if (reason == "project-limit-reached") {
    return (
      <Alert variant="destructive">
        <InfoIcon />
        <AlertTitle>Your project limit reached</AlertTitle>
        <AlertDescription>
          You have reached the maximum number of projects allowed for your
          current plan. Please upgrade to a higher plan to create more projects.
        </AlertDescription>
      </Alert>
    );
  }

  return <></>;
};

const page = () => {
  const searchParams = useSearchParams();
  console.log(searchParams.get("reason"));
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

        <ShowWarning reason={searchParams.get("reason") || ""} />

        <section className=" mt-10 flex flex-row flex-wrap justify-center items-center">
          {pricePlans.map((p) =>
            p.popular ? (
              <div className={`w-6/12 gap-0`}>
                <div className="w-full py-2 px-6 bg-green-600">
                  <h4 className=" font-bold text-base font-mono">Popular</h4>
                </div>
                <Card className={`w-full gap-0`}>
                  <Badge className=" px-8">{p.planType}</Badge>
                  <CardHeader className=" text-4xl font-bold mt-4">
                    {p.title}
                  </CardHeader>

                  <CardContent>
                    <p className=" text-sm text-gray-400 mt-2">
                      {p.description}
                    </p>
                    <div className=" mt-8">
                      <span className=" text-7xl">{p.price}</span>/{" "}
                      <span>{p.currency}</span>.{" "}
                      <span className=" text-gray-400">
                        {p.subscriptionPeriod}
                      </span>
                    </div>
                    <ul className=" mt-8">
                      {p.fetures.map((f, index) => (
                        <li key={index} className=" text-white mb-2 text-sm">
                          {index + 1}) {f}
                        </li>
                      ))}
                    </ul>
                  </CardContent>

                  <CardFooter>
                    {p.planType == "FREE" ? (
                      <Button
                        children={<Link href="/">Start For Free</Link>}

                        className="bg-green-500 hover:bg-green-600  text-black w-full cursor-pointer mt-4"
                      ></Button>
                    ) : (
                      <Button className="bg-green-500 hover:bg-green-600  text-black w-full cursor-pointer mt-4">
                        Upgrade to PRO
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              </div>
            ) : (
              <Card className={`w-6/12 gap-0`}>
                <Badge className=" px-8">{p.planType}</Badge>
                <CardHeader className=" text-4xl font-bold mt-4">
                  {p.title}
                </CardHeader>

                <CardContent>
                  <p className=" text-sm text-gray-400 mt-2">{p.description}</p>
                  <div className=" mt-8">
                    <span className=" text-7xl">{p.price}</span>/{" "}
                    <span>{p.currency}</span>.{" "}
                    <span className=" text-gray-400">
                      {p.subscriptionPeriod}
                    </span>
                  </div>
                  <ul className=" mt-8">
                    {p.fetures.map((f, index) => (
                      <li key={index} className=" text-white mb-2 text-sm">
                        {index + 1}) {f}
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter>
                  {p.planType == "FREE" ? (
                    <Button
                      children={<Link href="/">Start For Free</Link>}

                      className="bg-green-500 hover:bg-green-600  text-black w-full cursor-pointer mt-4"
                    ></Button>
                  ) : (
                    <Button className="bg-green-500 hover:bg-green-600  text-black w-full cursor-pointer mt-4">
                      Upgrade to PRO
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ),
          )}
        </section>
      </section>
    </main>
  );
};

export default page;
