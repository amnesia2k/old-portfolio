"use client";

import HeaderTitle from "@/components/common/HeaderTitle";
import { aboutDoodle } from "@/public";
import Image from "next/image";

export default function About() {
  return (
    <div>
      <HeaderTitle />
      <div>
        <Image src={aboutDoodle} alt="about_image" width={400} height={400} />
      </div>
    </div>
  );
}
