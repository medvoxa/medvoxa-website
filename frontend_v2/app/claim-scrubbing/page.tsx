import type { Metadata } from "next";
import SeoPage from "@/components/site/SeoPage";

export const metadata: Metadata = {
  title: "Claim Scrubbing and Claim Validation",
  description: "Claim scrubbing checks coding, coverage and payer rules before submission so fewer claims are rejected or denied. See how MEDVOXA validates claims.",
  alternates: { canonical: "https://www.medvoxa.com/claim-scrubbing" },
};

export default function Page() {
  return (
    <SeoPage
      eyebrow="Claim scrubbing"
      title="Claim scrubbing and validation before the claim is"
      accent="sent"
      description="Errors found before submission cost minutes. The same errors found after a rejection or denial cost weeks."
      sections={[
        { h: "What claim scrubbing is", p: ["Claim scrubbing is a set of rule-based checks applied to a claim before it goes to the payer. The goal is to catch errors and missing information early, while they are quick and cheap to fix."] },
        { h: "What gets checked", ul: ["Patient, subscriber and coverage information.", "Provider and billing identifiers such as NPI and taxonomy.", "CPT and ICD-10 code validity, and whether diagnoses support the procedures billed.", "Modifiers and place of service.", "National Correct Coding Initiative (NCCI) edits and medically unlikely edit (MUE) limits where they apply.", "Payer-specific requirements and filing rules.", "Claim format and required fields for the electronic professional claim (837P)."] },
        { h: "Rejections versus denials", p: ["Clean claims that pass front-end edits move on to payer adjudication. Claims with format or data errors are rejected before processing, while claims that fail payer rules after processing are denied. Scrubbing aims to reduce both by fixing problems before the claim leaves the practice."], links: [["How denials are managed", "/denial-management"]] },
        { h: "Rules plus human review", p: ["Rules are good at consistent, repeatable checks. Some issues need judgment, such as documentation questions, unusual payer policies or complex specialty services. MEDVOXA routes those exceptions to experienced billers instead of sending them blindly."] },
        { h: "How MEDVOXA validates claims", p: ["MEDVOXA applies structured, payer-aware validation across coding, coverage, structure and modifiers, releases clean claims through controlled electronic submission, and sends exceptions into visible review queues with a clear owner."], links: [["Intelligent claims", "/solutions/intelligent-claims"], ["All services", "/services"]] },
      ]}
      faqs={[
        ["Does claim scrubbing guarantee payment?", "No. It reduces avoidable errors, but payers still decide coverage and payment under their own policies."],
        ["Is claim scrubbing the same as medical coding?", "No. Coding assigns the codes that describe the service. Scrubbing checks the finished claim against coding rules, coverage and payer requirements."],
        ["Who reviews claims that fail the checks?", "Exceptions go to experienced billers who correct the claim or contact the practice when information is missing."],
      ]}
      related={[
        ["Denial management", "Work and prevent denied claims.", "/denial-management"],
        ["Intelligent claims", "Structured claim preparation and validation.", "/solutions/intelligent-claims"],
        ["Medical billing services", "The full billing workflow.", "/medical-billing-services"],
      ]}
    />
  );
}
