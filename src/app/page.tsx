import Contact from "@/components/sections/contact";
import Featured from "@/components/sections/featured";
import Hero from "@/components/sections/hero";
import Quotes from "@/components/sections/quotes";
import Tooling from "@/components/sections/tooling";

export default function HomePage() {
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

      <section id="projects">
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
