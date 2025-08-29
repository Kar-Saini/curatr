import Navbar from "@/components/Navbar";
import React from "react";

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="h-screen">
      <Navbar />
      <div className="h-full pt-14">{children}</div>
    </div>
  );
};

export default MainLayout;
