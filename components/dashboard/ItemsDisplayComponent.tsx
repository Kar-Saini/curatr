import { ItemType } from "@/lib/types";
import React, { useEffect, useState } from "react";
import ItemCard from "./ItemCardComponent";
import AddNewItemComponent from "./AddNewItemComponent";
import { getUserItems } from "@/app/actions/getUserItems";

const ItemsDisplayComponent = () => {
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
    <div className="col-start-1 col-end-9 row-start-1 row-end-7 flex h-full gap-2 rounded-md border px-2 py-4 flex-col">
      <AddNewItemComponent
        error={error}
        setError={setError}
        items={items}
        setItems={setItems}
      />
      <section className=" flex h-full w-full flex-2 flex-col px-2 scrollable overflow-y-auto">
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
    </div>
  );
};

export default ItemsDisplayComponent;
