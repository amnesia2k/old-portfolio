"use client";

import React from "react";
import { navLinks, SideBar } from ".";
import Link from "next/link";
import { usePathname } from "next/navigation";

const SideMenu = () => {
  const pathname = usePathname();

  return (
    <div className="fixed left-0 top-0 z-50 h-screen flex flex-col items-center justify-between">
      <div className="w-0.5 h-[50px] bg-black dark:bg-white"></div>
      <ul className="flex flex-col items-center justify-center gap-[60px]">
        {SideBar.map(({ id, label, href }) => {
          const isActive = pathname === href;
          return (
            <li key={id} className="-rotate-90">
              {id !== 5 ? (
                <Link
                  href={href}
                  className={`font-semibold hover:underline decoration-2 ${
                    isActive ? "line-through hover:no-underline" : ""
                  }`}
                >
                  {label}
                </Link>
              ) : (
                <a
                  href={href}
                  className="font-semibold"
                  referrerPolicy="no-referrer"
                  target="_blank"
                >
                  {label}
                </a>
              )}
            </li>
          );
        })}
      </ul>
      <div className="w-0.5 h-[85px] bg-black dark:bg-white"></div>
    </div>
  );
};

export default SideMenu;
