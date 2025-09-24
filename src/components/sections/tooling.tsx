import React from "react";
import { Badge } from "../ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/tabs";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiGit,
  SiDocker,
  SiReactrouter,
  SiLinux,
  SiExpo,
} from "react-icons/si";

const techCategories = {
  frontend: [
    { name: "React.js", icon: <SiReact color="#61DAFB" /> },
    { name: "Next.js", icon: <SiNextdotjs color="#000000" /> },
    { name: "React Router", icon: <SiReactrouter color="#ff0000" /> },
    { name: "React Native", icon: <SiReact color="#61DAFB" /> },
    { name: "Expo", icon: <SiExpo color="#339933" /> },
    { name: "TailwindCSS", icon: <SiTailwindcss color="#06B6D4" /> },
  ],
  backend: [
    { name: "Node.js", icon: <SiNodedotjs color="#339933" /> },
    { name: "Express", icon: <SiExpress color="#000000" /> },
    { name: "MongoDB", icon: <SiMongodb color="#47A248" /> },
    { name: "PostgreSQL", icon: <SiPostgresql color="#4169E1" /> },
  ],
  tools: [
    { name: "JavaScript", icon: <SiJavascript color="#F7DF1E" /> },
    { name: "TypeScript", icon: <SiTypescript color="#3178C6" /> },
    { name: "Git", icon: <SiGit color="#F05032" /> },
    { name: "Docker", icon: <SiDocker color="#2496ED" /> },
    { name: "Linux", icon: <SiLinux color="#000000" /> },
  ],
};

function TechGrid({
  tools,
}: {
  tools: { name: string; icon: React.ReactNode }[];
}) {
  return (
    <div className="flex flex-wrap gap-4 pt-6">
      {tools.map((tool) => (
        <Badge
          key={tool.name}
          variant="outline"
          className="bg-primary/5 text-primary inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium"
        >
          {tool.icon}
          {tool.name}
        </Badge>
      ))}
    </div>
  );
}

export default function Tooling() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <div className="mb-7 text-center">
          <h2 className="mb-4 text-3xl font-bold lg:text-4xl">Technologies</h2>
          <p className="text-muted-foreground lg:text-lg">
            Tools, languages, and platforms I master
          </p>
        </div>

        <Tabs defaultValue="frontend" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="frontend" className="cursor-pointer">
              Client
            </TabsTrigger>
            <TabsTrigger value="backend" className="cursor-pointer">
              Server
            </TabsTrigger>
            <TabsTrigger value="core" className="cursor-pointer">
              Core
            </TabsTrigger>
          </TabsList>

          <TabsContent value="frontend">
            <TechGrid tools={techCategories.frontend} />
          </TabsContent>
          <TabsContent value="backend">
            <TechGrid tools={techCategories.backend} />
          </TabsContent>
          <TabsContent value="core">
            <TechGrid tools={techCategories.tools} />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
