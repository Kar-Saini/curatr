import { BookmarkIcon } from "lucide-react";
import React from "react";
import Link from "next/link";
import { getUserInfo } from "@/app/actions/getUserInfo";
import { Button } from "./ui/button";
import { logout } from "@/app/actions/logout";
import LogoutButton from "./LogoutButton";

const Navbar = async () => {
  const user = await getUserInfo();
  console.log(user);
  return (
    <nav
      className="border-b fixed w-full top-0 left-0 right-0 
      border-neutral-500  bg-neutral-100
       z-50 px-4 sm:px-6 lg:px-8 flex justify-between items-center h-14 "
    >
      <Link href={"/"}>
        <span className="flex items-center space-x-2">
          <BookmarkIcon className="h-8 w-8 text-primary" />
          <span className="font-extrabold text-2xl">Curatr</span>
        </span>
      </Link>
      <div className="hidden md:flex items-center space-x-8">
        <p>{user?.email?.split("@")[0]}</p>
        {user?.email && <LogoutButton />}
      </div>
    </nav>
  );
};

export default Navbar;
