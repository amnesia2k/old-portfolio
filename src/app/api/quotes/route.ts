import { quotes } from "@/app/data/quote";

export async function GET() {
  return new Response(JSON.stringify(quotes), {
    headers: { "Content-Type": "application/json" },
    status: 200,
  });
}
