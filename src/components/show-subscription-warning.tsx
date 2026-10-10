"use client";
import { InfoIcon } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { useSearchParams } from "next/navigation";

const ShowSubscriptionWarning = () => {
  const searchParams = useSearchParams();
  console.log(searchParams.get("reason"));
  const reason = searchParams.get("reason");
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

export default ShowSubscriptionWarning;
