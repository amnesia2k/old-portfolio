export type Project = {
  id: string;
  title: string;
  technologies: string[];
  link: string;
  github: string;
  image: string;
  featured: boolean;
};

export async function getProjects(): Promise<Project[]> {
  try {
    const res = await fetch("/api/projects");
    if (!res.ok) throw new Error("Failed to fetch projects");

    const data = (await res.json()) as Project[] | null;
    return data?.filter(Boolean) ?? [];
  } catch (err) {
    console.error("Error fetching projects:", err);
    return [];
  }
}
