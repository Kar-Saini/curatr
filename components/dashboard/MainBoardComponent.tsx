"use client";

import type React from "react";
import { useEffect, useState } from "react";
import { getUserItems } from "@/app/actions/getUserItems";

import type { ItemType } from "@/lib/types";
import TimeAndDateCard from "./TimeAndDate";
import AddNewItemComponent from "./AddNewItemComponent";
import ItemsDisplayComponent from "./ItemsDisplayComponent";
import AIChatboxComponent from "./AIChatboxComponent";
import NotificationComponent from "./NotificationComponent";

const MainBoardComponent = () => {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden">
      <main className="grid h-full w-full grid-cols-12 grid-rows-6 gap-2 p-6">
        <ItemsDisplayComponent />
        <AIChatboxComponent />
        <TimeAndDateCard />
      </main>
    </div>
  );
};

export default MainBoardComponent;
