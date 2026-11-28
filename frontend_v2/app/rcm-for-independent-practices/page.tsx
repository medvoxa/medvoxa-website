import type { Metadata } from "next";
import SeoPage from "@/components/site/SeoPage";

export const metadata: Metadata = {
  title: "Revenue Cycle Management for Independent Practices",
  description: "Revenue cycle management for independent physician practices and specialty groups: billing, claims, denials, payments and reporting in one governed workflow.",
  alternates: { canonical: "https://www.medvoxa.com/rcm-for-independent-practices" },
};

export default function Page() {
  return (
    <SeoPage
      eyebrow="For independent practices"
      title="Revenue cycle management for"
      accent="independent practices"
      description="Your practice should run medicine. MEDVOXA runs the revenue cycle behind it with clear ownership and visible results."
      sections={[
        { h: "The revenue cycle challenges independent practices face", ul: ["Small administrative teams stretched across front desk, billing and patient calls.", "Payer rules that differ by plan and change over time.", "Follow-up on denied and unpaid claims that slips when the schedule is full.", "Little visibility into what has been billed, paid, denied and still open."] },
        { h: "What a revenue cycle partner provides", p: ["A revenue cycle partner takes responsibility for the work between the visit and the payment, with a defined process instead of ad hoc fixes. For an independent practice, that means a dedicated billing function without the overhead of building every part of it in-house."] },
        { h: "The stages MEDVOXA covers", ul: ["Charge capture and coding review.", "Claim scrubbing and electronic submission.", "Denial management and appeals.", "Payment posting and reconciliation.", "Patient billing and A/R follow-up.", "Analytics and reporting."], links: [["Service details", "/services"], ["Medical billing services", "/medical-billing-services"]] },
        { h: "Specialty-aware billing", p: ["Cardiology, orthopedics, gastroenterology, behavioral health and other specialties each bill different services under different rules. We organize the workflow around the services your providers actually bill."], links: [["Specialties we support", "/specialties"]] },
        { h: "Getting started", p: ["We begin with a conversation about your specialties, systems and goals, put the agreements in place, and then configure and go live in a controlled way. The steps are laid out on our homepage."], links: [["How onboarding works", "/#onboarding"], ["Founding practice program", "/founding"]] },
      ]}
      faqs={[
        ["Is MEDVOXA only for large groups?", "No. We are built for independent practices and specialty groups, including smaller organizations."],
        ["Will we keep visibility into our revenue?", "Yes. Reporting on claims, denials, payments and A/R is part of the service."],
        ["How do we get started?", "Request a demo or contact us. We will discuss your practice and explain the next steps."],
      ]}
      related={[
        ["Medical billing services", "What end-to-end billing includes.", "/medical-billing-services"],
        ["Pricing", "How engagements are scoped.", "/pricing"],
        ["Security", "How we approach healthcare data.", "/security"],
      ]}
    />
  );
}
