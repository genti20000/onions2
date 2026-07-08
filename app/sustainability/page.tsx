import type { Metadata } from "next";
import { ContentPage, ContentSection } from "@/components/content-page";

export const metadata: Metadata = { title: "Sustainability & Production" };

export default function ProductionPage() {
  return (
    <ContentPage eyebrow="Sustainability" title="A narrow collection." intro="We keep the range focused: three tees, two colours, clear product information.">
      <ContentSection title="Materials">
        <p>Our launch range uses selected blanks with published fabric specifications. Fibre composition, certifications and traceability statements shown at launch should be based only on final sampled products.</p>
      </ContentSection>
      <ContentSection title="Making">
        <p>Production and fulfilment decisions should be finalised after sampling. We avoid claims that are not backed by confirmed supplier information.</p>
      </ContentSection>
      <ContentSection title="Honesty">
        <p>A focused collection reduces complexity; it does not remove manufacturing impact. We publish only substantiated product and partner claims.</p>
      </ContentSection>
    </ContentPage>
  );
}
