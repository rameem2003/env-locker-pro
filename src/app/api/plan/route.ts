import { pricePlans } from "@/lib/price-plan";
import { NextResponse } from "next/server";

export const GET = async () => {
  return NextResponse.json(pricePlans);
};
