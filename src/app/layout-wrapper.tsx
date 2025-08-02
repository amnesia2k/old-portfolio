"use client";

import React, { useEffect, useState } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

type LayoutWrapperProps = {
  children: React.ReactNode;
};

export default function LayoutWrapper({ children }: LayoutWrapperProps) {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-primary mb-4 animate-pulse text-6xl font-bold md:text-8xl">
            Olatilewa
          </h1>
          <div className="bg-primary mx-auto h-1 w-32 animate-pulse rounded-full" />
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-[100px]">{children}</main>
      <Footer />
    </>
  );
}
