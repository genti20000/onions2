import type { Metadata } from "next";
import { ContentPage, ContentSection } from "@/components/content-page";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <ContentPage eyebrow="Legal" title="Terms & Conditions" intro="These terms are a pre-launch template and should be completed with registered business details before sales begin.">
      <ContentSection title="Products">
        <p>We make reasonable efforts to describe products accurately. Colour appearance can vary by screen. Final product measurements and availability should be confirmed before launch.</p>
      </ContentSection>
      <ContentSection title="Pricing">
        <p>Prices are shown in GBP. Entry Tee is £39, Core Tee is £45, Premium Tee is £55, and the Core two-pack is £80 unless changed before purchase.</p>
      </ContentSection>
      <ContentSection title="Payment">
        <p>Payments are not enabled in this MVP. Checkout terms will be completed before live sales begin.</p>
      </ContentSection>
      <ContentSection title="Returns">
        <p>Your statutory rights are not affected. Details of our 30-day returns approach are available on the Shipping & Returns page.</p>
      </ContentSection>
    </ContentPage>
  );
}
