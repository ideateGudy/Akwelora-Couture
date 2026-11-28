import type { Metadata } from "next";
import { SizeGuideClient } from "@/components/SizeGuideClient";
import { getMeasurementGuide } from "@/data/measurements";

export const metadata: Metadata = {
  title: "Size & Measurement Guide",
  description:
    "How to take accurate bespoke tailoring measurements for men's and women's garments at Akwelora Couture.",
};

export default function SizeGuidePage() {
  const menGuide = getMeasurementGuide("Men");
  const womenGuide = getMeasurementGuide("Women");

  return <SizeGuideClient menGuide={menGuide} womenGuide={womenGuide} />;
}
