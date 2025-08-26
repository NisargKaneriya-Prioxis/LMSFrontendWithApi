"use client";

import React, { useState } from "react";
import { HoveredLink, Menu, MenuItem, ProductItem } from "@/components/ui/navbar-menu";
import { cn } from "@/lib/utils/cn";
import { useRouter } from "next/navigation";

export default function Navbar({ className }: { className?: string }) {
  const [active, setActive] = useState<string | null>(null);
  const router = useRouter();

  const handleNavigation = (path: string, item: string) => {
    setActive(item);
    router.push(path); 
  };

  return (
    <div className={cn("fixed top-10 inset-x-0 max-w-2xl mx-auto z-50", className)}>
      <Menu setActive={setActive}>
        <button onClick={() => handleNavigation("/", "Home")}>
          Home
        </button>
        <button onClick={() => handleNavigation("/Practice", "Practice")}>
          Practice
        </button>
        <button onClick={() => handleNavigation("/ContactUs", "ContactUs")}>
          ContactUs
        </button>
        <button onClick={() => handleNavigation("/ContactList", "ContactList")}>
          ContactUsList
        </button>
        <button onClick={() => handleNavigation("/AboutUs", "AboutUs")}>
          AboutUs
        </button>
      </Menu>
    </div>
  );
}
