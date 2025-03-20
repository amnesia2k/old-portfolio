import React from "react";
import { homeBtn } from "../constants/constants";
import RevealOnScroll from "../reveal-on-scroll";

export default function Home() {
  return (
    <section
      id="#"
      className="min-h-screen flex items-center justify-center mt-20 md:mt-0 lg:mt-5 relative"
    >
      <div className="text-center z-10 px-4">
        <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
          Hi there, I'm Olatilewa
        </h1>

        <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto">
          I am a Frontend Web Developer with expertise in creating responsive,
          user-friendly, and visually engaging web applications using modern
          technologies. I am passionate about delivering seamless user
          experiences through clean code, intuitive design, and innovative
          solutions. I aim to create impactful solutions that align with user
          needs and company goals.
        </p>

        <div className="flex justify-center space-x-4">
          {homeBtn.map((item) => (
            <a
              key={item.id}
              href={`#${item.href}`}
              className={`${item.classes} py-3 px-5 rounded font-medium hover:-translate-y-0.5`}
            >
              {item.link}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
