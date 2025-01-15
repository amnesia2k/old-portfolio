"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { SideBar } from ".";
import { usePathname } from "next/navigation";
import { ModeToggle } from "../mode-toggle";

const TopBar = () => {
  const [open, setOpen] = useState(false);
  const sidebarRef = useRef(null);
  const pathname = usePathname();

  const toggleMenu = () => {
    // setOpen((prev) => !prev);
    setOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (sidebarRef.current && !sidebarRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  });

  return (
    <header className="flex w-full justify-between items-center p-[30px]">
      {/* Logo */}
      <Link
        href="/"
        className="text-xl font-semibold text-primary cursor-pointer"
      >
        Ola_the_Dev
      </Link>

      {/* Menu Icon */}
      <div onClick={toggleMenu} className="cursor-pointer">
        <Menu size={35} />
      </div>

      {/* Sidebar */}
      <aside
        ref={sidebarRef}
        className={`fixed top-0 right-0 h-full w-[250px] bg-white dark:bg-[#0a0a0a] transform shadow-lg ${
          open ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-300 ease-in-out z-50`}
      >
        <div className="p-4 flex justify-between items-center">
          <div onClick={toggleMenu} className="cursor-pointer">
            <X size={35} />
          </div>

          <ModeToggle />
        </div>

        <div className="flex flex-col items-start px-6 space-y-4">
          <hr className="h-[1px] w-[calc(100%+3rem)] -mx-6" />

          <ul className="flex flex-col items-center justify-center mx-auto gap-[60px]">
            {SideBar.map(({ id, label, href }) => {
              const isActive = pathname === href;
              return (
                <li
                  key={id}
                  onClick={() => {
                    setOpen(false);
                  }}
                >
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

          {/* <Link
            href="/cart"
            onClick={toggleMenu}
            className="flex items-center space-x-2"
          >
            <span>My Cart</span>
          </Link> */}
        </div>
      </aside>
    </header>
  );
};

export default TopBar;
