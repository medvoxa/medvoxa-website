import type { Metadata } from "next";
import SeoPage from "@/components/site/SeoPage";

export const metadata: Metadata = {
  title: "HIPAA and Medical Billing: What to Expect from a Billing Partner",
  description: "How HIPAA applies to medical billing: business associate agreements, Security Rule safeguards, minimum necessary and breach notification, plus questions to ask a billing partner.",
  alternates: { canonical: "https://www.medvoxa.com/hipaa-and-medical-billing" },
};

export default function Page() {
  return (
    <SeoPage
      eyebrow="Guide"
      title="HIPAA and medical billing:"
      accent="what practices should expect"
      description="A plain-language overview of how HIPAA applies when a practice works with an outside billing partner."
      sections={[
        { h: "Why HIPAA applies to billing", p: ["Billing uses protected health information (PHI), including patient identifiers, diagnoses and services. A billing company that creates, receives, maintains or transmits PHI on behalf of a covered entity, such as a physician practice, is a business associate under HIPAA and has its own obligations."] },
        { h: "The business associate agreement", p: ["HIPAA requires a written Business Associate Agreement (BAA) between the practice and the billing partner before PHI is shared. A BAA sets out how PHI may be used and disclosed, the safeguards the partner must maintain, how breaches are reported, and what happens to subcontractors and to PHI when the relationship ends."] },
        { h: "Security Rule safeguards", p: ["The HIPAA Security Rule expects administrative, physical and technical safeguards for electronic PHI. In practice, practices should ask about:"], ul: ["Access controls and unique user accounts, with access limited by role.", "Audit logs showing who accessed or changed what.", "Encryption and protections for data in transit and at rest.", "Workforce training and a documented security risk analysis.", "Incident response and breach reporting procedures."] },
        { h: "Minimum necessary", p: ["HIPAA generally expects uses and disclosures of PHI to be limited to the minimum necessary for the purpose. A billing partner should request and keep only the information it needs to do the work."] },
        { h: "Breach notification", p: ["If unsecured PHI is breached, a business associate must notify the covered entity, and the covered entity must notify affected individuals without unreasonable delay and no later than 60 days after discovery, with additional notices in some cases. Your BAA should state how quickly your partner will tell you."] },
        { h: "Questions to ask a billing partner", ul: ["Will you sign a BAA before we share any PHI?", "Who can access our data, and how is access logged?", "Where is data stored and how is it protected?", "Which subcontractors touch PHI, and are they bound by BAAs?", "How do you handle an incident, and how soon will we hear about it?", "What happens to our data if we end the relationship?"] },
        { h: "A note on \"HIPAA certified\"", p: ["There is no official government HIPAA certification for billing companies, so be cautious of any vendor that claims one. Look for concrete evidence of safeguards, policies and agreements instead.", "This page is general information, not legal advice. HIPAA obligations depend on each organization and its circumstances. Do not send PHI through this website. Learn more about our approach on the Security page."], links: [["MEDVOXA security approach", "/security"], ["Privacy Policy", "/privacy"]] },
      ]}
      faqs={[
        ["Does a billing company need to sign a BAA?", "Yes. A billing company that handles PHI for a covered entity is a business associate, and HIPAA requires a written agreement before PHI is shared."],
        ["Is there a HIPAA certification for billing software or companies?", "No official HIPAA certification exists. Evaluate a vendor by its safeguards, policies and willingness to sign a BAA."],
      ]}
      related={[
        ["Security", "How MEDVOXA approaches healthcare data.", "/security"],
        ["Medical billing services", "What end-to-end billing includes.", "/medical-billing-services"],
        ["Privacy Policy", "How this website handles information.", "/privacy"],
      ]}
    />
  );
}
