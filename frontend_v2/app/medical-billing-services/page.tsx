import type { Metadata } from "next";
import SeoPage from "@/components/site/SeoPage";

export const metadata: Metadata = {
  title: "Medical Billing Services for Physician Practices",
  description: "Medical billing services for independent practices and specialty groups: coding review, claim submission, denial follow-up, payment posting and A/R.",
  alternates: { canonical: "https://www.medvoxa.com/medical-billing-services" },
};

export default function Page() {
  return (
    <SeoPage
      eyebrow="Medical billing services"
      title="Medical billing services built for"
      accent="independent practices"
      description="MEDVOXA handles the billing work between the patient visit and the collected payment, so your team can focus on patients."
      sections={[
        { h: "What medical billing services include", p: ["Medical billing is more than sending claims. A complete service covers the whole path from the encounter to the final payment, including the follow-up that most often gets dropped when a practice is busy."],
          ul: ["Charge capture and coding review: CPT, ICD-10, modifiers, place of service and documentation checks.", "Claim scrubbing and electronic submission with payer-specific edits.", "Denial management and appeals, with root causes fed back to the front end.", "Payment posting from ERA and EOB data, with contractual and underpayment checks.", "Patient billing and A/R follow-up on self-pay and aged balances.", "Reporting on claims, denials, payments and aging."],
          links: [["Full service details", "/services"], ["Denial management", "/denial-management"], ["Claim scrubbing", "/claim-scrubbing"]] },
        { h: "Why practices outsource medical billing", p: ["Billing rules differ by payer and change often, and specialty services carry their own coding and documentation requirements. Many independent practices find it hard to keep that expertise in-house, especially for follow-up work on denied and unpaid claims.", "A billing partner gives the practice a dedicated team and a defined workflow, so claims are prepared consistently, exceptions have an owner, and the practice can see where revenue stands."] },
        { h: "What to look for in a medical billing company", ul: ["Specialty experience that matches the services your providers bill.", "A signed Business Associate Agreement and clear data safeguards before any PHI is shared.", "Named ownership of denials, appeals and aged A/R, not just claim submission.", "Regular reporting you can read without a billing background.", "A clear explanation of how pricing is set and what it includes.", "A defined onboarding process with agreed responsibilities on both sides."] },
        { h: "How MEDVOXA works with practices", p: ["MEDVOXA combines experienced revenue-cycle operations with structured claim governance, so each claim passes defined checks and every exception is routed to an accountable worklist. We serve independent physician practices and specialty groups in the United States.", "Our onboarding path, from discovery and agreements through go-live and reporting, is described on our homepage."], links: [["See how onboarding works", "/#onboarding"], ["Pricing approach", "/pricing"]] },
      ]}
      faqs={[
        ["What do medical billing services cost?", "Pricing depends on practice size, specialty, payer mix, claim volume and the services you need. Our pricing page explains the engagement options, and we scope a proposal after a conversation about your practice."],
        ["Which practices does MEDVOXA serve?", "Independent physician practices, specialty groups and multi-provider organizations in the United States."],
        ["Do you handle denied claims?", "Yes. Denial management and appeals are part of the service, including categorizing denials, working them by deadline and tracing repeat causes."],
        ["Is protected health information safe to send through your website?", "No. Do not send PHI through the website or by ordinary email. Customers exchange data through the secure channels set up during onboarding."],
      ]}
      related={[
        ["Denial management", "Categorize, appeal and prevent repeat denials.", "/denial-management"],
        ["Claim scrubbing", "Catch errors before claims reach the payer.", "/claim-scrubbing"],
        ["RCM for independent practices", "A revenue cycle partner for smaller practices.", "/rcm-for-independent-practices"],
      ]}
    />
  );
}
