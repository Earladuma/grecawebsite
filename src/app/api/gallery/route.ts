import galleryData from "@/data/gallery.json";

export async function GET() {
  return new Response(JSON.stringify(galleryData || []), { status: 200 });
}
