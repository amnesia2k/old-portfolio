"use client";

import Contact from "@/components/sections/contact";
import Featured from "@/components/sections/featured";
import Hero from "@/components/sections/hero";
import Quotes from "@/components/sections/quotes";
import Tooling from "@/components/sections/tooling";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";

export default function HomePage() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (pathname === "/") {
      const hash = window.location.hash || "";
      if (hash === "#projects") {
        const el = document.getElementById("projects");
        if (el) {
          // Delay scroll slightly to ensure content is rendered
          setTimeout(() => {
            el.scrollIntoView({ behavior: "smooth" });
          }, 100);
        }
      }
    }
  }, [pathname, searchParams]);

  return (
    <div className="min-h-screen">
      <section>
        {" "}
        {/* className="py-20" */}
        <Hero />
      </section>

      <section>
        <Tooling />
      </section>

      <section id="projects" className="lg:scroll-mt-[75px]">
        <Featured />
      </section>

      <section>
        <Quotes />
      </section>

      <section>
        <Contact />
      </section>
    </div>
  );
}
