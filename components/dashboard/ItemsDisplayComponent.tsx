import { ItemType } from "@/lib/types";
import React from "react";
import ItemCard from "./ItemCardComponent";
import CalendarWithEvents from "./CalendarComponent";

const ItemsDisplayComponent = ({ items }: { items: ItemType[] }) => {
  return (
    <div className="col-start-1 col-end-9 row-start-1 row-end-5 flex h-full gap-4 rounded-md border px-2 py-4">
      <section className=" flex h-full w-full flex-2 flex-col border-r-2 px-2 ">
        <h2 className="text-pretty text-2xl font-semibold">All Items</h2>
        <div className="scrollable overflow-y-auto">
          {items.length === 0 ? (
            <p className="mt-2 text-sm text-muted-foreground">
              No items yet. Click “Add Bookmark” to create your first one.
            </p>
          ) : (
            <ul className="mt-2 grid grid-cols-1 gap-2">
              {items.map((item) => (
                <li key={item.id}>
                  <ItemCard item={item} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <CalendarWithEvents />
    </div>
  );
};

export default ItemsDisplayComponent;
