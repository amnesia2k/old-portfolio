const { cache } = require("react");

export const getProjects = cache(async () => {
  const baseUrl =
    process.env.NODE_ENV === "production"
      ? process.env.URL
      : process.env.NEXT_PUBLIC_BASE_URL; // Local dev URL from Next.js

  // ? `https://${process.env.URL}` // Netlify URL or production API URL
  if (!baseUrl) {
    throw new Error("Base URL is not set");
  }

  const res = await fetch(`${baseUrl}/api/projects`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Failed to fetch projects from ${baseUrl}`);
  }
  // console.log("Fetching fresh projects:", res);
  return res.json();
});
