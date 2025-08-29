"use server";
import { JWTPayload } from "jose";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

export async function getUserInfo() {
  const cookie = cookies();
  const token = (await cookie).get("token");

  if (token) {
    const decodedVal = jwt.decode(token.value) as JWTPayload & {
      email: string;
      id: string;
    };
    return { email: decodedVal?.email as string, id: decodedVal?.id };
  }
}
