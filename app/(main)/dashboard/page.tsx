"use client";

import Sidebar from "@/components/Sidebar";
import MainBoardComponent from "@/components/dashboard/MainBoardComponent";

export default function DashboardPage() {
  return (
    <div className="flex h-full bg-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <MainBoardComponent />
      </div>
    </div>
  );
}
