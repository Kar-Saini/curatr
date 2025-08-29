"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";
import { getUserItems } from "@/app/actions/getUserItems";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import React from "react";
import { ItemType } from "@/lib/types";
import addNewItem from "@/app/actions/addNewItem";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";

const NEW_ITEM: Pick<ItemType, "title" | "description" | "url"> = {
  title: "",
  description: "",
  url: "",
};

const AddNewItemComponent = ({
  error,
  setError,
  items,
  setItems,
}: {
  error: string | null;
  setError: (e: string | null) => void;
  items: ItemType[];
  setItems: (item: ItemType[]) => void;
}) => {
  const [showAddItem, setShowAddItem] = useState(false);
  const [loading, setLoading] = useState(false);
  const titleRef = useRef<HTMLInputElement | null>(null);
  const [newItem, setNewItem] = useState(NEW_ITEM);

  useEffect(() => {
    if (showAddItem) {
      const id = requestAnimationFrame(() => titleRef.current?.focus());
      return () => cancelAnimationFrame(id);
    }
  }, [showAddItem]);

  async function handleAddNewItem(e?: React.FormEvent) {
    e?.preventDefault();
    setError(null);

    if (!newItem.title.trim()) {
      setError("Please enter a title.");
      return;
    }

    const payload = {
      title: newItem.title.trim(),
      description: newItem.description?.trim() || "",
      url: newItem.url?.trim() || "",
    };

    setLoading(true);
    try {
      await addNewItem(payload as typeof NEW_ITEM);
      const updated = await getUserItems();
      if (updated) setItems(updated);
      setNewItem(NEW_ITEM);
      setShowAddItem(false);
    } catch (err) {
      setError("Could not save the bookmark. Please try again.");
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="relative flex justify-between px-2">
      <h2 className="text-pretty text-2xl font-semibold">All Items</h2>
      <Button
        variant="default"
        size="sm"
        className="cursor-pointer justify-start"
        onClick={() => setShowAddItem((prev) => !prev)}
        aria-expanded={showAddItem}
        aria-controls="add-bookmark-card"
      >
        <Plus className="mr-2 h-4 w-4" />
        Add Bookmark
      </Button>

      {showAddItem && (
        <Card
          id="add-bookmark-card"
          className="absolute right-4 top-12 z-10 w-80 shadow-xl"
          role="dialog"
          aria-label="Add new bookmark"
        >
          <form onSubmit={handleAddNewItem}>
            <CardHeader>
              <CardTitle className="text-pretty">Add New Bookmark</CardTitle>
              <CardDescription>Enter bookmark details</CardDescription>
            </CardHeader>

            <CardContent className="flex flex-col gap-3">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="bm-title" className="text-xs font-medium">
                  Title
                </label>
                <Input
                  id="bm-title"
                  ref={titleRef}
                  placeholder="e.g. Vercel Docs"
                  value={newItem.title}
                  onChange={(e) =>
                    setNewItem((s) => ({ ...s, title: e.target.value }))
                  }
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="bm-url" className="text-xs font-medium">
                  URL (optional)
                </label>
                <Input
                  id="bm-url"
                  placeholder="https://example.com"
                  inputMode="url"
                  value={newItem.url ?? ""}
                  onChange={(e) =>
                    setNewItem((s) => ({ ...s, url: e.target.value }))
                  }
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="bm-desc" className="text-xs font-medium">
                  Description
                </label>
                <Textarea
                  id="bm-desc"
                  placeholder="Short description"
                  value={newItem.description || ""}
                  onChange={(e) =>
                    setNewItem((s) => ({ ...s, description: e.target.value }))
                  }
                  rows={3}
                />
              </div>

              {error && (
                <p className="text-xs text-red-600" role="alert">
                  {error}
                </p>
              )}
            </CardContent>

            <CardFooter className="flex justify-end gap-2">
              <Button
                type="button"
                className="cursor-pointer bg-transparent"
                variant="outline"
                size="sm"
                onClick={() => {
                  setShowAddItem(false);
                  setError(null);
                }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                size="sm"
                disabled={loading}
                className="cursor-pointer"
              >
                {loading ? "Saving..." : "Save"}
              </Button>
            </CardFooter>
          </form>
        </Card>
      )}
    </div>
  );
};

export default AddNewItemComponent;
