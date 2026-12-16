import type { Metadata } from "next";
import { WardsContent } from "./WardsContent";

export const metadata: Metadata = {
  title: "Wajir's Six Constituencies",
  description: "Wajir North, Wajir East, Wajir West, Wajir South, Eldas and Tarbaj — six constituencies, one county. Find yours and see the campaign's local focus.",
  alternates: { canonical: "/wards" },
  openGraph: { title: "Wajir's Six Constituencies · Affey for Governor 2027", description: "Wajir North, Wajir East, Wajir West, Wajir South, Eldas and Tarbaj — six constituencies, one county. Find yours and see the campaign's local focus.", url: "/wards" },
};

export default function WardsPage() {
  return <WardsContent />;
}
