"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ExternalLink, Mail } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Image from "next/image";
import { getProjects, type Project } from "@/lib/getProjects";
import { useEffect, useState } from "react";

export default function WorkPage() {
  const [allProjects, setAllProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllProjects = async () => {
      try {
        const data = await getProjects();
        const sorted = data.sort((a, b) => Number(b.id) - Number(a.id));
        setAllProjects(sorted);
      } catch (err) {
        console.error("Failed to fetch projects:", err);
      } finally {
        setLoading(false);
      }
    };

    void fetchAllProjects();
  }, []);

  return (
    <div className="min-h-screen">
      <div className="px-6 pb-12 md:pt-24">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="mb-6 text-4xl font-bold lg:text-6xl">My Work</h1>
          <p className="mx-auto max-w-3xl text-xl">
            A collection of projects that showcase my skills in frontend and
            full-stack development. Each project represents a unique challenge
            and creative solution.
          </p>
        </div>
      </div>

      <div className="px-6 pb-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {loading
              ? Array.from({ length: 6 }).map((_, index) => (
                  <Card key={index} className="overflow-hidden">
                    <CardContent className="p-0">
                      <Skeleton className="h-48 w-full" />
                      <div className="p-6">
                        <Skeleton className="mb-3 h-6 w-3/4" />
                        {/* Skeleton for fixed-height description */}
                        <Skeleton className="mb-4 h-[4.5rem] w-full" />
                        <div className="mb-6 flex flex-wrap gap-2">
                          {Array.from({ length: 3 }).map((_, techIndex) => (
                            <Skeleton
                              key={techIndex}
                              className="h-5 w-20 rounded-md"
                            />
                          ))}
                        </div>
                        <div className="flex gap-3">
                          <Skeleton className="h-9 w-1/2 rounded-md" />
                          <Skeleton className="h-9 w-1/2 rounded-md" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              : allProjects.map((project) => (
                  <Card
                    key={project.id}
                    className="group overflow-hidden transition-all duration-300 hover:shadow-xl"
                  >
                    <CardContent className="p-0">
                      <div className="relative h-48 overflow-hidden">
                        <Image
                          src={project.image || "/placeholder.svg"}
                          alt={project.title}
                          fill
                          unoptimized
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
                        <div className="absolute top-4 right-4">
                          <Badge
                            variant="secondary"
                            className="rounded-full bg-white/90 text-gray-900"
                          >
                            {project.category}
                          </Badge>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="mb-3 text-xl font-bold transition-colors group-hover:text-blue-600">
                          {project.title}
                        </h3>
                        <p className="mb-4 line-clamp-3 min-h-[4.5rem] text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                          {project.description}
                        </p>
                        <div className="mb-6 flex flex-wrap gap-2">
                          {project.technologies.map((tech, index) => (
                            <Badge
                              key={index}
                              variant="outline"
                              className="text-xs"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex gap-3">
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 bg-transparent"
                            asChild
                          >
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <FaGithub className="mr-2 h-4 w-4" />
                              Code
                            </a>
                          </Button>
                          <Button size="sm" className="flex-1" asChild>
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink className="mr-2 h-4 w-4" />
                              Live
                            </a>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-blue-100 px-6 py-20 dark:from-blue-900/20 dark:to-blue-800/20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-4 text-2xl font-bold lg:text-3xl">
            Like What You See?
          </h2>
          <p className="mb-8 lg:text-xl">
            Let&apos;s work together to bring your ideas to life
          </p>
          <Button asChild className="rounded-full px-8! py-5! text-lg">
            <a href="mailto:tilewaolatoye17@gmail.com">
              <Mail className="mr-2 h-5 w-5" />
              Get in touch
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
