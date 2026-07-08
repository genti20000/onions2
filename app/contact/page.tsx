import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { ContentPage, ContentSection } from "@/components/content-page";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <ContentPage eyebrow="Contact" title="How can we help?" intro="For product, sizing and order enquiries, contact our customer care team.">
      <ContentSection title="Email">
        <p>hello@no-onions.co.uk</p>
        <p>Monday to Friday, 9:00-17:00 UK time. We aim to respond within two working days.</p>
      </ContentSection>
      <ContactForm />
    </ContentPage>
  );
}
