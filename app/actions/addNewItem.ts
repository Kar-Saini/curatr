"use server";

import { NEW_ITEM } from "@/components/dashboard/MainBoardComponent";
import { ItemType } from "@/lib/types";
import prisma from "@/lib/utils";
import { revalidatePath } from "next/cache";
import { getUserInfo } from "./getUserInfo";

export default async function addNewItem(newItem: typeof NEW_ITEM) {
  const user = await getUserInfo();
  if (!user) return;

  await prisma.item.create({
    data: {
      title: newItem.title,
      description: newItem.description,
      url: newItem.url,
      userId: user.id,
    },
    include: { user: true },
  });
  revalidatePath("/dashboard");
  return true;
}
