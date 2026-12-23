import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
  console.log("/api/payment/cancel");
  try {
    const params = req.nextUrl.searchParams;
    const tran_id = params.get("tran_id");

    if (!tran_id) {
      return NextResponse.json(
        { success: false, message: "Missing parameters" },
        { status: 400 },
      );
    }

    const cancelURL = new URL("/console/upgrade/cancel", req.url);
    cancelURL.searchParams.set("tran_id", tran_id);

    return NextResponse.redirect(cancelURL, { status: 303 });
  } catch (error) {
    console.error("Error in /api/payment/cancel:", error);
    return NextResponse.json(
      { success: false, message: "Payment Cancel Request Failed" },
      { status: 500 },
    );
  }
};
