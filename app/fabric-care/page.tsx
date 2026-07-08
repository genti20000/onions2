import type { Metadata } from "next";
import { ContentPage, ContentSection } from "@/components/content-page";

export const metadata: Metadata = { title: "Fabric & Care" };

export default function FabricCarePage() {
  return (
    <ContentPage eyebrow="Fabric & Care" title="Choose your weight." intro="Our launch tees range from soft lightweight cotton to a heavier everyday cotton option.">
      <ContentSection title="Fabric">
        <p>Entry Tee: Bella + Canvas 3001, 142 GSM. Core Tee: Econscious EC1000, 186 GSM. Premium Tee: Gildan 5000 Heavy Cotton, 180 GSM.</p>
        <p>Final fibre, decoration and product-label details should be confirmed against physical samples before live sale.</p>
      </ContentSection>
      <ContentSection title="Care">
        <p>Machine wash at 30 degrees with similar colours. Turn inside out before washing. Reshape while damp and dry naturally.</p>
        <p>Avoid tumble drying and bleach. Iron cool on reverse if needed.</p>
      </ContentSection>
    </ContentPage>
  );
}
