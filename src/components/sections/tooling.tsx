import React from "react";
import { Badge } from "../ui/badge";

const techStack = [
  { id: 1, tool: "React.js", icon: "⚛️" },
  { id: 2, tool: "Next.js", icon: "⏭️" },
  { id: 3, tool: "TypeScript", icon: "🔷" },
  { id: 4, tool: "JavaScript", icon: "🟨" },
  { id: 5, tool: "TailwindCSS", icon: "🌬️" },
  { id: 6, tool: "Node.js", icon: "🟢" },
  { id: 7, tool: "Express", icon: "🚂" },
  { id: 8, tool: "MongoDB", icon: "🍃" },
  { id: 9, tool: "PostgreSQL", icon: "🐘" },
  { id: 10, tool: "Git", icon: "🔧" },
  { id: 11, tool: "Docker", icon: "🐳" },
];

export default function Tooling() {
  return (
    <div className="px-6 py-20">
      <div className="mx-auto max-w-2xl">
        <div className="mb-7 text-center">
          <h2 className="mb-4 text-3xl font-bold lg:text-4xl">Tooling</h2>
          <p className="text-lg">
            Technologies I work with to bring ideas to life
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {techStack.map((tech) => (
            <Badge
              key={tech.id}
              variant="outline"
              className="bg-primary/20 text-primary rounded-full px-4 py-2 text-sm font-medium"
            >
              {tech.tool}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
