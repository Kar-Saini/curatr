interface OTP_TYPE {
  otp: string;
  time: number;
}

export class OTP_STORE {
  private static instance: OTP_STORE;
  private otps: Record<string, OTP_TYPE>;
  private constructor() {
    this.otps = {};
  }
  public static getInstance() {
    if (!this.instance) this.instance = new OTP_STORE();
    return this.instance;
  }

  addOtp(email: string, otp: string) {
    const currTime = new Date().getTime();
    this.otps[email] = { otp, time: currTime };
    console.log(otp);
    console.log(this.otps);
  }

  verifyOtp(email: string, enteredOtp: string) {
    console.log(this.otps);

    if (!this.otps[email]) return { validation: false, msg: "OTP Invalid" };

    const currTime = new Date().getTime();
    if (this.otps[email].time + 5 * 60 * 1000 < currTime)
      return { validation: false, msg: "OTP Expired" };

    if (this.otps[email].otp !== enteredOtp)
      return { validation: false, msg: "Incorrect OTP" };
    delete this.otps[email];
    return { validation: true, msg: "OTP Verified" };
  }
}
