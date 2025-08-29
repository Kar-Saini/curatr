"use client";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { Archive, Badge, BookmarkIcon, Plus, Star } from "lucide-react";

const Sidebar = () => {
  const folders = [
    { name: "Development", count: 12, color: "bg-blue-500" },
    { name: "Design", count: 8, color: "bg-purple-500" },
    { name: "Research", count: 15, color: "bg-green-500" },
    { name: "Personal", count: 6, color: "bg-orange-500" },
  ];
  const [selectedFolder, setSelectedFolder] = useState("All");

  return (
    <div
      className={`w-46 hidden md:flex bg-card border-r border-border flex-col transition-all duration-300`}
    >
      <div className="flex-1 p-4 space-y-6">
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-3">
            Quick Actions
          </h3>
        </div>

        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-3">
            Navigation
          </h3>
          <div className="space-y-1">
            <Button
              variant={selectedFolder === "All" ? "secondary" : "ghost"}
              size="sm"
              className="w-full justify-start"
              onClick={() => setSelectedFolder("All")}
            >
              <BookmarkIcon className="h-4 w-4 mr-2" />
              {"All Bookmarks"}
            </Button>
            <Button variant="ghost" size="sm" className="w-full justify-start">
              <Star className="h-4 w-4 mr-2" />
              {"Starred"}
            </Button>

            <Button variant="ghost" size="sm" className="w-full justify-start">
              <Archive className="h-4 w-4 mr-2" />
              {"Archive"}
            </Button>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-3">
            Popular Tags
          </h3>
          <div className="flex flex-wrap gap-1">
            {["react", "design", "css", "typescript", "documentation"].map(
              (tag) => (
                <p key={tag} className="text-xs text-bl">
                  {tag}
                </p>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
