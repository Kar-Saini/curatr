import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import prisma from "@/lib/utils";

export async function POST(req: NextRequest) {
  try {
    const { email, otp } = await req.json();
    console.log(email);
    if (!email || !otp)
      return NextResponse.json({ error: "Email is required" }, { status: 400 });

    const otpInDb = await prisma.oTP.findFirst({ where: { emailId: email } });
    if (!otpInDb)
      return NextResponse.json({ error: "OTP Invalid" }, { status: 400 });
    console.log(otpInDb);
    console.log(otp);
    if (otpInDb.otp == otp) {
      const newUser = await prisma.user.create({
        data: {
          email,
        },
      });
      const token = jwt.sign(
        { email, id: newUser.id },
        process.env.JWT_SECRET!,
        {
          expiresIn: "3d",
        }
      );
      const response = NextResponse.json({ message: "OTP Verified" });
      response.cookies.set("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 3 * 24 * 60 * 60,
        path: "/",
      });
      await prisma.oTP.delete({ where: { id: otpInDb.id } });
      return response;
    } else
      return NextResponse.json({ message: "OTP Inccorect" }, { status: 400 });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
