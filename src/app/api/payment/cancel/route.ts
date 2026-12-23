import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
  console.log("/api/payment/fail");
  try {
    const params = req.nextUrl.searchParams;
    const tran_id = params.get("tran_id");

    if (!tran_id) {
      return NextResponse.json(
        { success: false, message: "Missing parameters" },
        { status: 400 },
      );
    }

    const failURL = new URL("/console/upgrade/fail", req.url);
    failURL.searchParams.set("tran_id", tran_id);

    return NextResponse.redirect(failURL, { status: 303 });
  } catch (error) {
    console.error("Error in /api/payment/fail:", error);
    return NextResponse.json(
      { success: false, message: "Payment processing failed" },
      { status: 500 },
    );
  }
};
