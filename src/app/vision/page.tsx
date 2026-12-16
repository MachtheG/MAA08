import type { Metadata } from "next";
import { VisionContent } from "./VisionContent";

export const metadata: Metadata = {
  title: "Vision",
  description: "A vision for Wajir: six priorities — water and drought resilience, livestock, health, education, roads and connectivity, and peace and good governance.",
  alternates: { canonical: "/vision" },
  openGraph: { title: "Vision · Affey for Governor 2027", description: "A vision for Wajir: six priorities — water and drought resilience, livestock, health, education, roads and connectivity, and peace and good governance.", url: "/vision" },
};

export default function VisionPage() {
  return <VisionContent />;
}
