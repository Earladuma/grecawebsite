import newsData from "@/data/news.json";

export async function GET() {
  return new Response(JSON.stringify(newsData || []), { status: 200 });
}
