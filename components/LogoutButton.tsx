"use client";
import React from "react";
import { Button } from "./ui/button";
import { logout } from "@/app/actions/logout";

const LogoutButton = () => {
  async function handleLogout() {
    await logout();
  }
  return (
    <Button
      variant={"destructive"}
      className="cursor-pointer"
      onClick={handleLogout}
    >
      logout
    </Button>
  );
};

export default LogoutButton;
