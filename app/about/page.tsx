import type { Metadata } from "next";
import { ContentPage, ContentSection } from "@/components/content-page";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <ContentPage eyebrow="About" title="Nothing unnecessary." intro="No Onions begins with a plain T-shirt collection refined around weight, proportion and restraint.">
      <ContentSection title="Our Approach">
        <p>We focus on proportion, weight and finish rather than outward branding. The result is meant to work quietly, day after day.</p>
      </ContentSection>
      <ContentSection title="The Product">
        <p>White and black only at launch. Three foundations: the soft Entry Tee, the organic cotton Core Tee and the heavier Premium Tee.</p>
      </ContentSection>
      <ContentSection title="The Price">
        <p>Entry at £39. Our recommended Core Tee at £45. Premium at £55. Clear pricing for considered essentials.</p>
      </ContentSection>
    </ContentPage>
  );
}
