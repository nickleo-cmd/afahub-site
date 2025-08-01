"use client";

import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

// import { Menu } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      setScrolled(offset > 500); // change this threshold as needed
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "transition-all duration-300 ease-in-out",
        scrolled
          ? "bg-white fixed top-0 left-0 right-0 z-50 shadow-md"
          : "bg-transparent fixed top-0 left-0 right-0 z-50"
      )}
    >
      <nav
        aria-label="Global"
        className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
      >
        <div className="flex lg:flex-1">
          <a href="#" className="-m-1.5 p-1.5">
            <span className="sr-only">Your Company</span>
            <span className={cn("text-3xl font-bold", scrolled ? "text-gray-900" : "text-white")}>AFA <span className="text-green-pea-500">Hub</span></span>
          </a>
        </div>
        <div className="flex flex-1 justify-end">
          <Button variant={"primary"}>Notify Me</Button>
        </div>
      </nav>
    </header>
  );
}
