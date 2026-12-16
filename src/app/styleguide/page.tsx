import type { Metadata } from "next";
import { StyleguideContent } from "./StyleguideContent";

export const metadata: Metadata = {
  title: "Style guide",
  robots: { index: false, follow: false },
};

export default function StyleguidePage() {
  return <StyleguideContent />;
}
