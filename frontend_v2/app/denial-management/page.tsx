import type { Metadata } from "next";
import SeoPage from "@/components/site/SeoPage";

export const metadata: Metadata = {
  title: "Medical Claim Denial Management and Appeals",
  description: "Structured denial management for physician practices: categorize denials, work them by deadline, appeal with documentation and fix root causes.",
  alternates: { canonical: "https://www.medvoxa.com/denial-management" },
};

export default function Page() {
  return (
    <SeoPage
      eyebrow="Denial management"
      title="Medical claim denial management that finds the"
      accent="root cause"
      description="A denied claim is unpaid revenue with a deadline. A structured process works each denial and stops the same ones from coming back."
      sections={[
        { h: "What denial management is", p: ["Denial management is the work of identifying denied claims, understanding why the payer denied them, correcting or appealing them in time, and using what you learn to prevent repeat denials.", "A denial is different from a rejection. A rejected claim fails front-end edits and is never processed by the payer, while a denied claim was processed and the payer declined to pay all or part of it."] },
        { h: "Common reasons claims are denied", ul: ["Eligibility or coverage problems, including inactive coverage or the wrong payer on file.", "Missing or incorrect patient, provider or claim information.", "Coding and modifier errors, or diagnosis and procedure mismatches.", "Medical necessity questions and missing documentation.", "Missing or invalid prior authorization or referral.", "Timely filing limits missed.", "Duplicate claims and bundling edits."], links: [["Prevent errors before submission", "/claim-scrubbing"]] },
        { h: "How a structured denial process works", p: ["Remittance advice reports the reason for each adjustment using claim adjustment reason codes (CARC) and remittance advice remark codes (RARC). A structured process turns that information into work:"],
          ul: ["Categorize every denial by cause so patterns are visible.", "Prioritize by deadline and dollar value, because appeal windows and timely filing limits vary by payer.", "Correct and resubmit when the error is ours or the practice's, and appeal with supporting documentation when the denial is wrong.", "Track each denial to a final outcome with a clear owner.", "Feed root causes back to registration, coding and charge capture so they stop recurring."] },
        { h: "Prevention comes first", p: ["The cheapest denial is the one that never happens. Checking claims against coding, coverage and payer rules before submission reduces rework later, and the denial data you collect shows which checks to add next."] },
        { h: "How MEDVOXA handles denials", p: ["MEDVOXA routes denials and exceptions into accountable worklists, tracks deadlines, prepares appeals with supporting documentation and reports on denial patterns by payer and cause. Experienced billers make the calls that need payer and documentation judgment."], links: [["All services", "/services"], ["Payment reconciliation and A/R", "/services"]] },
      ]}
      faqs={[
        ["What is the difference between a rejection and a denial?", "A rejection means the claim failed front-end edits and was not processed, so it can usually be corrected and resubmitted. A denial means the payer processed the claim and declined payment, so it may need correction, resubmission or an appeal."],
        ["How long do I have to appeal a denial?", "It depends on the payer and the plan. Appeal and timely filing deadlines are set by each payer, which is why denials need to be worked by deadline."],
        ["Can denials be prevented?", "Many can. Front-end checks on eligibility, coding and payer requirements remove a large share of avoidable errors, and root-cause review addresses the rest."],
      ]}
      related={[
        ["Claim scrubbing", "Validate claims before they leave the practice.", "/claim-scrubbing"],
        ["Medical billing services", "End-to-end billing for physician practices.", "/medical-billing-services"],
        ["Services", "See every stage of the revenue cycle we handle.", "/services"],
      ]}
    />
  );
}
