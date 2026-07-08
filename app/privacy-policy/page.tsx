import type { Metadata } from "next";
import { ContentPage, ContentSection } from "@/components/content-page";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <ContentPage eyebrow="Legal" title="Privacy Policy" intro="This MVP template describes how customer information is handled. It should be reviewed with final company and service-provider details before trading.">
      <ContentSection title="Information">
        <p>We collect information you submit, such as email addresses for launch updates and messages sent through the contact form.</p>
      </ContentSection>
      <ContentSection title="Purpose">
        <p>Information is used to respond to enquiries, communicate requested launch updates and operate the storefront.</p>
      </ContentSection>
      <ContentSection title="Sharing">
        <p>Necessary information may be shared with hosting or communication services used to operate the store. Payment and fulfilment providers will be added before live trading.</p>
      </ContentSection>
      <ContentSection title="Your Rights">
        <p>UK data protection law may give you rights to access, correct or delete your personal information. Contact hello@no-onions.co.uk for privacy requests.</p>
      </ContentSection>
    </ContentPage>
  );
}
