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
  } else if (reason == "members-limit-reached") {
    return (
      <Alert variant="destructive">
        <InfoIcon />
        <AlertTitle>Your member limit reached</AlertTitle>
        <AlertDescription>
          You have reached the maximum number of members allowed for your
          current plan. Please upgrade to a higher plan to add more members.
        </AlertDescription>
      </Alert>
    );
  } else if (reason == "subscription-expired") {
    return (
      <Alert variant="destructive">
        <InfoIcon /> <AlertTitle>Your subscription has expired</AlertTitle>
        <AlertDescription>
          Your subscription has expired. Please renew your subscription to
          continue using our services without interruption.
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
