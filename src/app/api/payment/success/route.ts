import { updateSubscriptionStatus } from "@/app/_actions/subscription.action";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
  console.log("/api/payment/success");
  try {
    const params = req.nextUrl.searchParams;
    const tran_id = params.get("tran_id");
    const userId = params.get("userId");

    if (!tran_id || !userId) {
      return NextResponse.json(
        { success: false, message: "Missing parameters" },
        { status: 400 },
      );
    }

    await updateSubscriptionStatus(userId);

    const successUrl = new URL("/console/upgrade/success", req.url);
    successUrl.searchParams.set("tran_id", tran_id);

    return NextResponse.redirect(successUrl, { status: 303 });
  } catch (error) {
    console.error("Error in /api/payment/success:", error);
    return NextResponse.json(
      { success: false, message: "Payment processing failed" },
      { status: 500 },
    );
  }
};
