import type { Metadata } from "next";
import { AboutClient } from "@/components/AboutClient";
import { CtaBand } from "@/components/CtaBand";
import { aboutData } from "@/data/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Akwelora Couture—our Lagos bespoke atelier, heritage textiles, and commitment to hand-finished craftsmanship.",
};

export default function AboutPage() {
  return (
    <div className="w-full">
      <AboutClient data={aboutData} />
      <CtaBand />
    </div>
  );
}
