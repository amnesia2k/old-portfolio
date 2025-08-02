"use client";

import React, { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { getProjects, type Project } from "@/lib/getProjects";
import { Button } from "../ui/button";

export default function Hero() {
  const [projects, setProjects] = useState<Project[] | null>(null);

  useEffect(() => {
    async function fetchProjects() {
      const data = await getProjects();
      setProjects(data);
    }

    void fetchProjects();
  }, []);

  console.log("Projects:", projects);

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="mx-auto grid max-w-7xl items-center gap-y-12 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-lg">Hi, I&#39;m Olatilewa👋</p>
            <h1 className="text-5xl font-bold lg:text-7xl">
              <span className="text-primary">Full-Stack</span>
              <br />
              <span className="">Developer</span>
            </h1>
          </div>
          <p className="max-w-lg lg:text-lg">
            I build server and client-side experiences that feel good to use and
            even better to maintain, with clean code, clear structure, and
            minimal guesswork.
          </p>
          <Button asChild className="rounded-full px-8! py-5! text-lg">
            <a href="mailto:tilewaolatoye17@gmail.com">
              Let&#39;s Talk <ExternalLink className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </div>

        <div className="relative">
          <div className="absolute inset-0 rotate-6 transform rounded-3xl bg-gradient-to-br from-blue-400 to-blue-600"></div>
          <div className="relative rounded-3xl bg-white p-8 shadow-2xl">
            <Image
              src="/home-office.svg"
              alt="Developer illustration"
              width={400}
              height={400}
              className="h-auto w-full rounded-2xl"
            />
          </div>
          <div className="bg-primary absolute -top-4 -right-4 rotate-12 transform rounded-full px-4 py-2 text-sm font-medium text-white">
            Building solutions that matter
          </div>
        </div>
      </div>
    </div>
  );
}
