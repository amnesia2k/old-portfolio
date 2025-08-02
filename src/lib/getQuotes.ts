export type Quote = {
  id: string;
  text: string;
};

// Fisher-Yates shuffle
function shuffleArray<T>(array: T[]): T[] {
  const result = [...array]; // clone to avoid mutating original

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]] as [T, T];
  }

  return result;
}

export async function getQuotes(): Promise<Quote[]> {
  try {
    const res = await fetch("/api/quotes");
    if (!res.ok) throw new Error("Failed to fetch quotes");

    const data = (await res.json()) as Quote[] | null;
    const filtered = data?.filter(Boolean) ?? [];

    return shuffleArray(filtered);
  } catch (err) {
    console.error("Error fetching quotes:", err);
    return [];
  }
}
