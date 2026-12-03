import type { Metadata } from "next";
import LegalPage from "@/components/site/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms governing the use of the MEDVOXA website, www.medvoxa.com.",
  alternates: { canonical: "https://www.medvoxa.com/terms" },
};

export default function Terms() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="11/29/2026"
      intro={[
        "These Terms of Use govern your use of www.medvoxa.com (the \"Website\") operated by MEDVOXA (\"MEDVOXA\", \"we\", \"us\"). By using the Website you agree to these terms. If you do not agree, please do not use the Website.",
      ]}
      sections={[
        { h: "Website only", p: ["These terms cover the Website. Our services and the MEDVOXA application are provided only under a separate written agreement with the customer, which controls if it conflicts with these terms."] },
        { h: "Information only, not professional advice", p: ["Content on the Website is general information about healthcare revenue cycle management. It is not legal, compliance, coding, tax, financial or medical advice, and it does not create a customer, business associate or professional relationship. Coding and payer requirements change, so verify current requirements with the payer or a qualified advisor."] },
        { h: "No protected health information", p: ["Do not submit protected health information (PHI) or other patient-identifiable data through the Website. See our Privacy Policy."] },
        { h: "Sample content", p: ["Dashboards, figures and examples on the Website are illustrative samples. They are not customer results and are not a guarantee or prediction of any outcome."] },
        { h: "Acceptable use", ul: ["Do not misuse the Website, interfere with its operation, or attempt unauthorized access.", "Do not use automated means to scrape, overload or submit spam through our forms.", "Do not submit unlawful, infringing or misleading content, or information you have no right to share."] },
        { h: "Intellectual property", p: ["The Website, its design, text and the MEDVOXA name and logo belong to MEDVOXA or its licensors. You may view and share pages for ordinary business evaluation, but you may not copy, modify or redistribute Website content for other purposes without our written permission. CPT® is a registered trademark of the American Medical Association."] },
        { h: "Third-party links", p: ["The Website may link to third-party sites that we do not control. We are not responsible for their content or practices."] },
        { h: "Submissions", p: ["If you send us feedback or ideas, we may use them without obligation to you, except as stated in our Privacy Policy regarding personal information."] },
        { h: "Disclaimer", p: ["The Website is provided \"as is\" and \"as available\" without warranties of any kind, to the fullest extent permitted by law. We do not warrant that the Website will be uninterrupted, error-free or free of harmful components."] },
        { h: "Limitation of liability", p: ["To the fullest extent permitted by law, MEDVOXA will not be liable for indirect, incidental, special, consequential or punitive damages, or for loss of revenue or data, arising from your use of the Website."] },
        { h: "Changes", p: ["We may update the Website and these terms at any time. Continued use after a change means you accept the updated terms."] },
        { h: "Contact", p: ["MEDVOXA, hello@medvoxa.com."] },
      ]}
    />
  );
}
