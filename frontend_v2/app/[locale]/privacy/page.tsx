import type { Metadata } from "next";
import LegalPage from "@/components/site/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How MEDVOXA collects, uses and protects information submitted through www.medvoxa.com.",
  alternates: { canonical: "https://www.medvoxa.com/privacy" },
};

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="11/29/2026"
      intro={[
        "This Privacy Policy explains how MEDVOXA (\"MEDVOXA\", \"we\", \"us\") handles information collected through www.medvoxa.com (the \"Website\"). It applies to the Website only. The MEDVOXA application and the services we deliver to customers are governed by the customer's agreement with us and, where protected health information is involved, a Business Associate Agreement.",
      ]}
      sections={[
        { h: "Do not send patient information through this Website", p: ["The Website's forms, email addresses and careers pages are not designed to receive protected health information (PHI) or other patient-identifiable data. Please do not include patient names, dates of birth, member IDs, claim details or medical records in any message to us. If you are a customer, use the secure channels provided during onboarding."] },
        { h: "Information we collect", p: ["Information you provide: when you use the contact form, the founding practice application or the careers pages, we receive what you submit, such as your name, work email, practice or organization name, inquiry type, specialty, number of locations, and the message or notes you write.", "Information collected automatically: our hosting provider and analytics tools may record your IP address, browser and device type, pages viewed, referring page and the date and time of your visit. Our contact form also generates a hashed technical identifier from your browser and IP address, used only to detect repeated or abusive submissions."] },
        { h: "How we use information", ul: ["To respond to inquiries, schedule demonstrations and discuss our services.", "To review founding practice and careers submissions.", "To operate, secure and troubleshoot the Website and to prevent spam and abuse.", "To understand aggregate Website usage and improve our content.", "To comply with legal obligations and enforce our terms."] },
        { h: "What we do not do", p: ["We do not sell personal information. We do not share personal information for cross-context behavioral advertising, and we do not currently run advertising or remarketing on the Website. If that changes, we will update this policy first."] },
        { h: "Cookies and analytics", p: ["The Website uses technologies needed for it to function and may use Google Analytics to measure aggregate traffic, such as which pages are visited and how visitors arrive. We configure analytics so that the content of forms, names, email addresses and any health information are not sent to it. You can control cookies through your browser settings, and Google provides a browser add-on to opt out of Google Analytics."] },
        { h: "Service providers", p: ["We use trusted providers to operate the Website, including website hosting, email delivery for form submissions and analytics. They may process information on our behalf and only as needed to provide their services."] },
        { h: "Retention", p: ["We keep submitted information for as long as needed to handle your request, maintain our business records and meet legal obligations, and then delete or de-identify it."] },
        { h: "Security", p: ["We use reasonable administrative and technical safeguards, including encrypted connections (HTTPS), to protect information. No method of transmission or storage is completely secure, which is another reason not to send PHI through the Website."] },
        { h: "Your choices and rights", p: ["Depending on where you live, you may have the right to request access to, correction of, or deletion of personal information we hold about you, and to opt out of certain uses. To make a request, email hello@medvoxa.com. We may need to verify your identity and will respond as required by applicable law."] },
        { h: "Children", p: ["The Website is intended for businesses and professionals. It is not directed to children, and we do not knowingly collect information from children."] },
        { h: "Where information is processed", p: ["Information may be processed in the United States and in other countries where we or our service providers operate."] },
        { h: "Changes to this policy", p: ["We may update this policy from time to time. The \"Last updated\" date above shows when it was last revised."] },
        { h: "Contact", p: ["MEDVOXA, hello@medvoxa.com."] },
      ]}
    />
  );
}
