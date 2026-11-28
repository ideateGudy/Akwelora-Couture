import type { Metadata } from "next";
import { BespokeProcessClient } from "@/components/BespokeProcessClient";
import { CtaBand } from "@/components/CtaBand";
import { getPricingFactors } from "@/data/pricing-guide";
import { getProcessSteps } from "@/data/process";

export const metadata: Metadata = {
  title: "Bespoke Process & Pricing Guide",
  description:
    "Discover how an Akwelora Couture commission moves from consultation and fabric selection to hand-finished fittings and delivery.",
};

export default function BespokeProcessPage() {
  const steps = getProcessSteps();
  const pricingFactors = getPricingFactors();

  return (
    <div className="w-full">
      <BespokeProcessClient steps={steps} pricingFactors={pricingFactors} />
      <CtaBand />
    </div>
  );
}
