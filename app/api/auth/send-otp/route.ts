import { sendOtpEmail } from "@/app/server-store/emailSend";
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/utils";

export async function POST(req: NextRequest) {
  console.log("called");
  try {
    const { email } = await req.json();
    console.log(email);
    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const otp = generateOtp();
    await prisma.oTP.upsert({
      where: { emailId: email },
      create: { emailId: email, otp },
      update: { otp: otp },
    });

    await sendOtpEmail(email, otp);
    return NextResponse.json({ message: "OTP Sent" });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 }
    );
  }
}

function generateOtp() {
  return Math.floor(Math.random() * 1000000).toString();
}
