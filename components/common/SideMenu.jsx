"use client";

import React from "react";
import { navLinks, SideBar } from ".";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";
import { ModeToggle } from "../mode-toggle";

const SideMenu = () => {
  const pathname = usePathname();

  return (
    // <aside className={`border-r shadow-md ${className}`}>
    //   <div className="flex flex-col justify-center items-center h-screen gap-20">
    //     <div>{/* <ModeToggle /> */}Logo</div>
    //     <div className="flex flex-col gap-[30px] justify-center items-center">
    //       {navLinks.map(({ id, label, href, icon: Icon }) => {
    //         const isActive = pathname === href;
    //         return (
    //           <Link
    //             key={id}
    //             href={href}
    //             className={`group relative flex items-center`}
    //           >
    //             <TooltipProvider delayDuration={50}>
    //               <Tooltip>
    //                 <TooltipTrigger>
    //                   <Icon
    //                     className={`w-6 h-6 hover:text-red-500 ${
    //                       isActive ? "text-red-500" : "text-yellow-300"
    //                     }`}
    //                   />
    //                 </TooltipTrigger>
    //                 <TooltipContent side="right" sideOffset={15}>
    //                   {label}
    //                 </TooltipContent>
    //               </Tooltip>
    //             </TooltipProvider>
    //           </Link>
    //         );
    //       })}
    //     </div>
    //     <div className="-rotate-90">copy</div>
    //   </div>
    // </aside>
    <div className="fixed left-0 top-0 z-50 h-screen flex flex-col items-center justify-between">
      <div className="w-0.5 h-[85px] bg-black dark:bg-white"></div>
      <ul className="flex flex-col items-center justify-center gap-[60px]">
        {SideBar.map(({ id, label, href }) => {
          const isActive = pathname === href;

          return (
            <li key={id} className="-rotate-90">
              <Link
                href={href}
                className={`font-semibold hover:underline decoration-2 ${
                  isActive ? "line-through hover:no-underline" : ""
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="w-0.5 h-[85px] bg-black dark:bg-white"></div>
    </div>
  );
};

export default SideMenu;
