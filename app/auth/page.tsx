"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, Lock } from "lucide-react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function AuthPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [OtpVerified, setOtpVerified] = useState(false);

  async function handleSendOtp() {
    if (!email || !email.includes("@")) toast.error("Inavlid email");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/send-otp", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
      const parsedRes = await response.json();
      console.log(parsedRes);
      toast.success(parsedRes.message);
      setOtpSent(true);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  }

  async function handleOtpVerification() {
    if (otp.length < 6) {
      toast.error("Enter the 6 digit OTP");
    }
    try {
      const response = await fetch("/api/auth/verify-otp", {
        method: "POST",
        body: JSON.stringify({ email, otp }),
      });
      const parsedRes = await response.json();
      toast.success(parsedRes.message);
      router.push("/dashboard");
      setOtpVerified(true);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }
  if (OtpVerified) router.push("/dashboard");
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md ">
        <Card className="border-border bg-neutral-100">
          <CardHeader className="border-b-[2px] mx-10 py-2 border-neutral-300">
            <CardTitle className="text-5xl text-center ">Curatr</CardTitle>{" "}
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2 flex flex-col">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
                <div className="flex justify-end mt-2">
                  <Button
                    type="button"
                    className="items-end"
                    variant={"outline"}
                    disabled={loading || otpSent || email === ""}
                    onClick={handleSendOtp}
                  >
                    Send OTP
                  </Button>
                </div>
              </div>

              {otpSent && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="otp">OTP</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="otp"
                        type="otp"
                        placeholder="Enter the OTP"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full mt-4"
                    disabled={loading}
                    onClick={handleOtpVerification}
                  >
                    Verify
                  </Button>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
