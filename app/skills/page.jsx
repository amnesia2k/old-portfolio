import { technologies } from "@/components/common";
import React from "react";

export default function SkillPage() {
  return (
    <>
      {/* Desktop */}
      <div className="hidden xl:flex items-center justify-center gap-5">
        <div className="max-w-[520px]">
          <h3 className="text-[48px] leading-[64px] font-[700] w-[520px]">
            Frontend Technologies{" "}
            <span className="text-muted-foreground"> I Work</span> With
          </h3>
          <p className="text-[16px] leading-[24px] text-primary mt-[24px] w-[445px]">
            I’ve worked with a variety of tools on personal, professional, and
            open-source projects. My soft skills have played a key role in my
            growth and success in the tech industry. Here are some of the tools
            I have worked with:
          </p>
        </div>

        <div className="flex justify-center items-center mt-[40px] lg:mt-[0] pb-5 w-[500px]">
          <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-x-[24px] space-y-3">
            {technologies.map(({ id, label, icon, color }) => (
              <li
                key={id}
                id={id}
                className="w-[163px] h-[77px] mt-3 border dark:bg-[#1e1e1e] flex justify-center items-center hover:scale-95 shadow-md transition-all duration-300"
              >
                <div className="flex gap-[10px] justify-center items-center">
                  <span className="w-[35px] h-[35px] flex items-center">
                    {React.cloneElement(icon, { color: color, size: 24 })}
                  </span>
                  <p className="flex justify-center items-center text-[14px] text-black2 leading-[19px]">
                    {label}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile/Tablet */}
      <div className="xl:hidden">
        <div className="flex flex-col mb-[60px] justify-center px-5 text-center">
          <div className="max-w-[400px] mx-auto flex flex-col gap-3">
            <h3 className="text-[24px] font-semibold">
              Frontend Technologies{" "}
              <span className="text-muted-foreground"> I Work</span> With
            </h3>
            <p className="text-[14px]">
              I’ve worked with a variety of tools on personal, professional, and
              open-source projects. My soft skills have played a key role in my
              growth and success in the tech industry. Here are some of the
              tools I have worked with:
            </p>
          </div>

          <div className="flex justify-center items-center mt-5 pb-5">
            <ul className="grid grid-cols-2 justify-center gap-[10px]">
              {technologies.map(({ id, label, icon, color }) => (
                <li
                  key={id}
                  id={id}
                  className="w-[150px] h-[77px] border dark:bg-[#1e1e1e] flex justify-center items-center hover:scale-95 shadow-md transition-all duration-300"
                >
                  <div className="flex gap-[10px] justify-center items-center">
                    <span className="w-[35px] h-[35px] flex items-center">
                      {React.cloneElement(icon, { color: color, size: 24 })}
                    </span>
                    <p className="flex justify-center items-center text-[14px] text-black2 leading-[19px]">
                      {label}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
