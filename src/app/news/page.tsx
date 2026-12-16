import type { Metadata } from "next";
import { NewsContent } from "./NewsContent";

export const metadata: Metadata = {
  title: "News",
  description: "News and events from the Affey for Governor 2027 campaign across Wajir County.",
  alternates: { canonical: "/news" },
  openGraph: { title: "News · Affey for Governor 2027", description: "News and events from the Affey for Governor 2027 campaign across Wajir County.", url: "/news" },
};

export default function NewsPage() {
  return <NewsContent />;
}
