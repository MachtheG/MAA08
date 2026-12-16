import type { Metadata } from "next";
import { StoryContent } from "./StoryContent";

export const metadata: Metadata = {
  title: "The Story",
  description: "From a Wajir childhood to Parliament at twenty-seven, the embassy in Mogadishu and the Horn of Africa's peace and refugee work — the story of Hon. Amb. Mohamed Abdi Affey.",
  alternates: { canonical: "/story" },
  openGraph: { title: "The Story · Affey for Governor 2027", description: "From a Wajir childhood to Parliament at twenty-seven, the embassy in Mogadishu and the Horn of Africa's peace and refugee work — the story of Hon. Amb. Mohamed Abdi Affey.", url: "/story" },
};

export default function StoryPage() {
  return <StoryContent />;
}
