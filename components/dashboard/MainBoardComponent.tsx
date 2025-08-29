"use client";

import type React from "react";
import { useEffect, useState } from "react";
import { Archive, Heart, Plus, Star } from "lucide-react";
import { getUserItems } from "@/app/actions/getUserItems";

import type { ItemType } from "@/lib/types";
import TimeAndDateCard from "./TimeAndDate";
import AddNewItemComponent from "./AddNewItemComponent";
import ItemsDisplayComponent from "./ItemsDisplayComponent";
import AIChatboxComponent from "./AIChatboxComponent";
import NotificationComponent from "./NotificationComponent";

const MainBoardComponent = () => {
  const [items, setItems] = useState<ItemType[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const fetchedItems = await getUserItems();
        if (isMounted && fetchedItems) setItems(fetchedItems);
      } catch (e) {
        if (isMounted) setError("Failed to load items.");
      }
    })();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="flex h-full w-full flex-col overflow-hidden">
      <AddNewItemComponent
        error={error}
        setError={setError}
        items={items}
        setItems={setItems}
      />
      <main className="grid h-full w-full grid-cols-12 grid-rows-6 gap-2 p-6 pb-16">
        <ItemsDisplayComponent items={items} />
        <AIChatboxComponent />
        <NotificationComponent />
        <TimeAndDateCard />
      </main>
    </div>
  );
};

export default MainBoardComponent;
