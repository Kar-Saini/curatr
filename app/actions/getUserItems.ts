"use server";

import { getUserInfo } from "./getUserInfo";

export async function getUserItems() {
  const user = await getUserInfo();
  const items = await prisma?.item.findMany({ where: { userId: user?.id } });
  return items;
}
