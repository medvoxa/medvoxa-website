import { SectionTitle } from "@/components/site/Marketing";
import Reveal from "@/components/site/Reveal";

const STEPS = [
  ["01", "Discovery and fit", "We learn your specialties, providers, locations, payer mix, current practice management or EHR setup, billing volume and goals, and confirm whether we are the right fit."],
  ["02", "Agreements and privacy", "Before any protected health information is shared, we put the service agreement and a Business Associate Agreement in place."],
  ["03", "Secure access and enrollment", "We set up secure access to the data we need and complete clearinghouse, payer, remittance (ERA) and payment (EFT) enrollment steps as required for your practice."],
  ["04", "Configuration", "We configure providers, locations, payer rules, fee schedules, specialty coding rules, user access and escalation contacts, with your sign-off."],
  ["05", "Baseline review", "We review open A/R and the denial backlog so we know where revenue stands today and what to work first."],
  ["06", "Controlled go-live", "Claims start flowing under close monitoring, with experienced billers reviewing exceptions and working queues from day one."],
  ["07", "Ongoing operations and reporting", "We run the cycle day to day, report on claims, denials, payments and A/R, and review denial root causes with you so problems get fixed upstream."],
];

export default function Onboarding() {
  return (
    <section className="m-section" id="onboarding">
      <div className="m-container">
        <SectionTitle
          eyebrow="How onboarding works"
          title="A clear path from first call to live billing."
          text="Timing depends on practice size, systems and payer enrollment. We agree the plan with you at the start."
        />
        <div className="m-onb">
          {STEPS.map(([n, t, d], i) => (
            <Reveal key={n} delay={i * 50}>
              <div className="m-onb-step"><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
