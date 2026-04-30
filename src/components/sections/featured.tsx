"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent } from "../ui/card";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Button } from "../ui/button";
import { getProjects, type Project } from "@/lib/getProjects";
import { Badge } from "../ui/badge";
import Link from "next/link";
import Image from "next/image";
import { Skeleton } from "../ui/skeleton";

export default function Featured() {
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([]);
  const [currentProject, setCurrentProject] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getProjects();
        const filtered = data.filter((project) => project.featured);
        setFeaturedProjects(filtered);
      } catch (err) {
        console.error("Failed to fetch projects:", err);
      } finally {
        setLoading(false);
      }
    };

    void fetchProjects();
  }, []);

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % featuredProjects.length);
  };

  const prevProject = () => {
    setCurrentProject(
      (prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length,
    );
  };

  const project = featuredProjects[currentProject];

  return (
    <div className="px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold lg:text-4xl">
            Featured Projects
          </h2>
          <p className="text-lg">
            Showcasing my latest work and creative solutions
          </p>
        </div>

        <div className="relative mx-auto max-w-4xl">
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="grid gap-0 lg:grid-cols-2">
                <div className="relative h-64 lg:h-80">
                  {loading ? (
                    <Skeleton className="h-full w-full" />
                  ) : (
                    <Image
                      src={project?.image ?? "/placeholder.svg"}
                      alt={project?.title ?? "Project"}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="flex flex-col justify-center p-4">
                  {loading ? (
                    <>
                      <Skeleton className="mb-3 h-6 w-1/2" />
                      <Skeleton className="mb-4 h-5 w-1" />
                      <div className="mb-6 flex flex-wrap gap-2">
                        {Array.from({ length: 3 }).map((_, index) => (
                          <Skeleton
                            key={index}
                            className="h-5 w-20 rounded-md"
                          />
                        ))}
                      </div>
                      <div className="flex gap-4">
                        <Skeleton className="h-10 w-20 rounded-md" />
                        <Skeleton className="h-10 w-20 rounded-md" />
                      </div>
                    </>
                  ) : (
                    <>
                      <h3 className="mb-3 text-2xl font-bold">
                        {project?.title}
                      </h3>
                      <p className="mb-4 italic">{project?.description}</p>
                      <div className="mb-6 flex flex-wrap gap-2">
                        {project?.technologies?.map((tech, index) => (
                          <Badge
                            key={index}
                            variant="outline"
                            className="text-xs"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex gap-4">
                        <Button
                          variant="outline"
                          className="border-primary"
                          asChild
                        >
                          <a
                            href={project?.github}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <SiGithub className="mr-1 h-4 w-4" />
                            Code
                          </a>
                        </Button>
                        <Button variant="default" asChild>
                          <a
                            href={project?.link}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <ExternalLink className="mr-1 h-4 w-4" />
                            Live
                          </a>
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {!loading && (
            <>
              <div className="mt-8 flex items-center justify-center gap-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={prevProject}
                  className="border-primary h-10 w-10 cursor-pointer rounded-full bg-transparent p-0"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <div className="flex gap-2">
                  {featuredProjects.map((_, index) => (
                    <div
                      key={index}
                      className={`h-2 w-2 rounded-full transition-colors ${
                        index === currentProject
                          ? "bg-blue-600"
                          : "bg-gray-300 dark:bg-gray-600"
                      }`}
                    />
                  ))}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={nextProject}
                  className="border-primary h-10 w-10 cursor-pointer rounded-full bg-transparent p-0"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>

              <div className="mt-8 text-center">
                <Button
                  asChild
                  variant="outline"
                  className="border-primary bg-transparent px-8"
                >
                  <Link href="/work">See All Projects</Link>
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
