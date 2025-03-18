import { projects } from "@/app/data/projects";

export async function GET() {
  console.log("Returning projects:", projects);
  return new Response(JSON.stringify(projects), {
    headers: { "Content-Type": "application/json" },
    status: 200,
  });
}
