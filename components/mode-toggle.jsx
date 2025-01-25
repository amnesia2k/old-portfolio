"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "./ui/button";

export function ModeToggle() {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <Button
      onClick={toggleTheme}
      variant="ghost"
      className="w-[44px] h-[44px] p-5 rounded-full shadow-lg border"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <Sun className="h-[50px] w-[50px] text-white" />
      ) : (
        <Moon className="h-[50px] w-[50px] text-black" />
      )}
    </Button>
  );
}
