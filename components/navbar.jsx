import { AlignRight } from "lucide-react";
import Link from "next/link";
import React, { useEffect } from "react";
import { navLinks } from "./constants/constants";
import { X } from "lucide-react";

export default function Navbar({ menuOpen, setMenuOpen }) {
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <nav className="fixed top-0 w-full z-40 bg-[rgba(10, 10, 10, 0.8)] backdrop-blur-lg border-b border-white/10 shadow-lg">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href={"/"} className="font-mono text-xl font-bold text-white">
            Ola<span className="text-blue-500">.Dev</span>
          </Link>

          {/* Mobile Menu Icon */}
          <div
            className={`w-7 h-7 relative cursor-pointer z-40 md:hidden`}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <>
                <X />
              </>
            ) : (
              <>
                <AlignRight />
              </>
            )}
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks?.map((item) => (
              <a
                key={item?.id}
                href={`#${item?.href}`}
                className="text-gray-300 hover:text-white transition-colors"
              >
                {item?.link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
