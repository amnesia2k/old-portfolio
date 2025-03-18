export const getProjects = async () => {
  const baseUrl =
    process.env.NODE_ENV === "production"
      ? process.env.URL
      : process.env.NEXT_PUBLIC_BASE_URL;

  console.log("Base URL:", baseUrl);

  if (!baseUrl) {
    throw new Error("Base URL is not set");
  }

  try {
    const res = await fetch(`${baseUrl}/api/projects`, { cache: "no-store" });
    console.log("Response status:", res.status);
    const data = await res.json();
    console.log("Fetched projects:", data);
    return data;
  } catch (error) {
    console.error("Error fetching projects:", error);
    throw error;
  }
};
