import type { Metadata } from "next";
import { ContentPage, ContentSection } from "@/components/content-page";

export const metadata: Metadata = { title: "Shipping & Returns" };

export default function ShippingReturnsPage() {
  return (
    <ContentPage eyebrow="Customer Care" title="Shipping & Returns" intro="Shipping and returns are drafted for launch and should be confirmed before live sales.">
      <ContentSection title="UK Shipping">
        <p>Standard UK delivery is planned at £4.50. Orders over £90 receive complimentary standard shipping.</p>
        <p>Available shipping methods and estimated delivery timing will be confirmed when payment is enabled.</p>
      </ContentSection>
      <ContentSection title="Returns">
        <p>Return unworn, unwashed items within 30 days of delivery. Items must retain their interior label and be returned in their original condition.</p>
        <p>Contact hello@no-onions.co.uk with your order number to begin a return. Final returns instructions will be confirmed before launch.</p>
      </ContentSection>
    </ContentPage>
  );
}
