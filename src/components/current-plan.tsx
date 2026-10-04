"use client";
import { authClient } from "@/lib/auth-client";
import React from "react";

const CurrentPlan = () => {
  const { data } = authClient.useSession();
  return <div>first</div>;
};

export default CurrentPlan;
