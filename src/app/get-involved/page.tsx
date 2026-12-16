import type { Metadata } from "next";
import { GetInvolvedContent } from "./GetInvolvedContent";

export const metadata: Metadata = {
  title: "Get Involved",
  description: "Volunteer, host a conversation in your ward, or donate. This campaign belongs to the people of Wajir County.",
  alternates: { canonical: "/get-involved" },
  openGraph: { title: "Get Involved · Affey for Governor 2027", description: "Volunteer, host a conversation in your ward, or donate. This campaign belongs to the people of Wajir County.", url: "/get-involved" },
};

export default function GetInvolvedPage() {
  return <GetInvolvedContent />;
}
