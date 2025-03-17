import React from "react";
import { technologies } from "../constants/constants";
import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <div className="max-3xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
          About Me
        </h2>

        <div className="rounded-xl p-8 border-white/10 border">
          <p className="text-gray-300 mb-6">
            Passionate Developer with expertise in building scalable and
            innovative Web solutions
          </p>

          <div className="rounded-xl hover:-translate-y-1 transition-all">
            <h3 className="text-xl font-bold mb-4">My Skills</h3>

            <div className="flex flex-wrap gap-3">
              {technologies.map(({ id, label, icon, color }) => (
                <div
                  key={id}
                  className="border border-blue-500/50 text-blue-500 p-3 rounded text-[15px] hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition"
                >
                  <div className="flex gap-[10px] justify-center items-center">
                    <span className="w-[25px] h-[25px] flex items-center">
                      {React.cloneElement(icon, { color: color, size: 25 })}
                    </span>
                    <p className="flex justify-center items-center text-[14px] text-black2 leading-[19px]">
                      {label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 transition-all"></div>
        </div>
      </div>
    </section>
  );
}
