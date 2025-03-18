import { getProjects } from "@/app/utils/getProjects";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { Card, CardDescription } from "../ui/card";
import Image from "next/image";
import { Github } from "lucide-react";
import { Link } from "lucide-react";

export default function Projects() {
  const { data } = useQuery({
    queryKey: ["projects"],
    queryFn: getProjects,
    staleTime: 10000,
    gcTime: 300000,
  });

  console.log("Data:", data);

  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
          My Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data
            .sort((a, b) => b?.id - a?.id)
            .map((item) => (
              <Card
                key={item?.id}
                className="rounded-lg shadow-md border-blue-500/20 p-0 lg:hover:-translate-y-1 transition-all"
              >
                {/* hover:-translate-y-[10px] - this was in the card className */}
                <Image
                  src={item?.image}
                  alt={item?.title}
                  width={400}
                  height={400}
                  className="rounded-t-lg object-contain"
                />
                <CardDescription className="p-3 flex flex-col gap-1">
                  <h3 className="text-lg font-semibold">{item?.title}</h3>
                  <p className="text-base font-medium italic">
                    {item?.technologies.join(" + ")}
                  </p>
                  <div className="flex items-center gap-5 pt-2">
                    <a
                      href={item?.github}
                      className="flex items-center gap-[5px] text-md"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Github size={20} />
                      GitHub
                    </a>

                    <a
                      href={item?.link}
                      className="flex items-center gap-[5px] text-md"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Link size={20} />
                      Live Link
                    </a>
                  </div>
                </CardDescription>
              </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
