import type { Metadata } from "next";
import { RecordContent } from "./RecordContent";

export const metadata: Metadata = {
  title: "Record",
  description: "A sourced record of national and international public service — Parliament, foreign affairs, the embassy in Somalia, and Special Envoy roles for IGAD and UNHCR.",
  alternates: { canonical: "/record" },
  openGraph: { title: "Record · Affey for Governor 2027", description: "A sourced record of national and international public service — Parliament, foreign affairs, the embassy in Somalia, and Special Envoy roles for IGAD and UNHCR.", url: "/record" },
};

export default function RecordPage() {
  return <RecordContent />;
}
