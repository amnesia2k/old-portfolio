/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { ModeToggle } from "./mode-toggle";
import { usePathname, useRouter } from "next/navigation";

const navLinks = [
  { id: 1, name: "Home", path: "/" },
  { id: 2, name: "Work", path: "/work" },
  // We'll handle Featured separately because of scroll logic
  { id: 4, name: "Contact", path: "mailto:tilewaolatoye17@gmail.com" },
];

export default function Navbar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);
  const closeSidebar = () => setIsSidebarOpen(false);

  // Custom handler for Featured nav
  const handleFeaturedClick = (e: React.MouseEvent) => {
    e.preventDefault();
    closeSidebar();

    if (pathname === "/") {
      // Already on home, just scroll smoothly
      const element = document.getElementById("projects");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // Navigate to home with hash, will scroll on mount
      router.push("/#projects");
    }
  };

  return (
    <>
      {/* Desktop Floating Navbar */}
      <nav className="fixed top-6 left-1/2 z-50 hidden w-[850px] -translate-x-1/2 transform lg:block">
        <div className="bg-background/80 dark:bg-background/80 w-full rounded-full border border-gray-200 px-10 py-4 shadow-lg backdrop-blur-xl dark:border-gray-800">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-primary text-xl font-bold">
              <img src="/logo.png" alt="logo" className="h-auto w-[140px]" />
            </Link>
            <div className="flex space-x-10">
              {navLinks.map((link) => (
                <Link
                  key={link.id}
                  href={link.path}
                  className={`hover:text-primary text-sm font-medium transition-colors ${
                    pathname === link.path ? "text-primary font-semibold" : ""
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="#projects"
                onClick={handleFeaturedClick}
                className="hover:text-primary text-sm font-medium transition-colors"
              >
                Featured
              </a>
            </div>
            <ModeToggle />
          </div>
        </div>
      </nav>

      {/* Mobile Sticky Navbar */}
      <nav className="bg-background/80 dark:bg-background/80 fixed top-0 right-0 left-0 z-50 border-b border-gray-200 backdrop-blur-xl lg:hidden dark:border-gray-800">
        <div className="flex items-center justify-between px-5 py-4">
          <Link href="/" className="text-primary text-xl font-bold">
            <img src="/logo.png" alt="logo" className="h-auto w-[110px]" />
          </Link>
          <div className="flex items-center space-x-4">
            <ModeToggle />
            <button
              onClick={toggleSidebar}
              className="cursor-pointer focus:outline-none"
            >
              {isSidebarOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Mobile Sidebar Slide-In */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-64 transform bg-white p-6 shadow-lg transition-transform duration-300 ease-in-out lg:hidden dark:bg-black ${
          isSidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="mb-8 flex justify-end">
          <button onClick={closeSidebar} className="cursor-pointer">
            <X className="h-6 w-6" />
          </button>
        </div>
        <div className="flex flex-col space-y-6">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              href={link.path}
              onClick={closeSidebar}
              className={`hover:text-primary text-base font-medium transition-colors ${
                pathname === link.path ? "text-primary font-semibold" : ""
              }`}
            >
              {link.name}
            </Link>
          ))}
          {/* Featured Link */}
          <a
            href="#projects"
            onClick={handleFeaturedClick}
            className="hover:text-primary text-sm font-medium transition-colors"
          >
            Featured
          </a>
        </div>
      </div>
    </>
  );
}
