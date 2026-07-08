import type { Metadata } from "next";
import { ComparisonTable } from "@/components/ComparisonTable";
import { PricingCards } from "@/components/PricingCards";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Shop Premium Plain T-Shirts",
  description: "Shop Entry, Core and Premium tees in white and black. Refined made-on-demand basics from £39.",
};

export default function ShopPage() {
  return (
    <div className="page-container py-14 sm:py-24">
      <Reveal className="max-w-3xl">
        <p className="eyebrow mb-7">The Collection</p>
        <h1 className="font-serif text-6xl leading-[1.04] tracking-[-0.05em] sm:text-7xl">Refined essentials.</h1>
        <p className="mt-8 max-w-xl text-base leading-8 text-muted">
          Three carefully weighted plain tees in white and black. For an everyday uniform, begin with the recommended Core Tee.
        </p>
      </Reveal>
      <Reveal className="mt-16" delay={100}><PricingCards /></Reveal>
      <Reveal className="mt-24 sm:mt-32" delay={100}>
        <p className="eyebrow mb-7">Details</p>
        <h2 className="mb-12 font-serif text-5xl tracking-[-0.045em]">Compare the fit.</h2>
        <ComparisonTable />
      </Reveal>
    </div>
  );
}
