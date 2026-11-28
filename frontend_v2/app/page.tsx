import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/site/Reveal";
import Onboarding from "@/components/site/Onboarding";

import {
  Badge,
  Eyebrow,
  MiniDashboard,
  SectionTitle,
} from "@/components/site/Marketing";

export const metadata: Metadata = {
  title: { absolute: "MEDVOXA | Healthcare Revenue Cycle Management for Practices" },
  description:
    "MEDVOXA provides revenue cycle management for independent practices and specialty groups: claim scrubbing, denial management and payment reconciliation.",
  alternates: {
    canonical: "https://www.medvoxa.com",
  },
};

const services = [
  [
    "01",
    "Charge Capture & Coding",
    "Accurate capture, coding, modifiers and documentation review.",
  ],
  [
    "02",
    "Claim Scrubbing & Submission",
    "Payer-aware validation before claims leave your practice.",
  ],
  [
    "03",
    "Denial Management",
    "Systematic categorization, appeals and root-cause resolution.",
  ],
  [
    "04",
    "Payment Reconciliation",
    "ERA/EOB posting, contractual checks and underpayment review.",
  ],
  [
    "05",
    "Patient Billing & A/R",
    "Clear patient balances and disciplined follow-up.",
  ],
  [
    "06",
    "Analytics & Reporting",
    "Operational visibility into claims, denials, payments and A/R.",
  ],
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="m-page-hero m-hero-dark">
        <div className="m-container m-hero-grid">
          <div>
            <div
              className="m-actions"
              style={{ marginTop: 0, marginBottom: 18 }}
            >
              <Badge tone="blue">Now Onboarding Practices</Badge>
            </div>

            <h1 className="m-h1">
              Healthcare billing that works <em>for you.</em>
            </h1>

            <p className="m-lead">
              MEDVOXA combines experienced revenue-cycle operations with
              structured claim governance and intelligent automation — helping
              practices reduce billing friction, improve claim quality, and
              gain visibility into revenue.
            </p>

            <div className="m-actions">
              <Link href="/contact" className="m-btn m-btn-red">
                Request a Demo →
              </Link>

              <Link href="/services" className="m-btn m-btn-outline">
                Explore Services
              </Link>
            </div>

            <div className="m-actions" style={{ marginTop: 18 }}>
              <span className="m-badge">Built for independent practices</span>
              <span className="m-badge">Specialty groups</span>
            </div>
          </div>

          <div className="m-hero-aside">
            <MiniDashboard />
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="m-trust">
        <div className="m-container m-trust-row">

          <div className="m-trust-item">
            <span />
            Built for regulated healthcare environments
          </div>

          <div className="m-trust-item">
            <span />
            Structured claim governance
          </div>

          <div className="m-trust-item">
            <span />
            Now onboarding practices
          </div>
        </div>
      </section>

      {/* Revenue cycle */}
      <section className="m-section">
        <div className="m-container">
          <SectionTitle
            eyebrow="The revenue cycle"
            title="From patient visit to collected payment."
            text="One governed workflow across charge capture, coding, submission, denials, payment and A/R."
          />

          <div className="m-steps">
            {[
              [
                "01",
                "Capture",
                "Start with complete, normalized charge data.",
              ],
              [
                "02",
                "Validate",
                "Apply coding and payer-aware checks before submission.",
              ],
              [
                "03",
                "Resolve",
                "Route denials and exceptions into accountable worklists.",
              ],
              [
                "04",
                "Reconcile",
                "Connect payments, adjustments and A/R back to the claim.",
              ],
            ].map((x) => (
              <div className="m-step" key={x[0]}>
                <div className="m-step-num">{x[0]}</div>
                <h3>{x[1]}</h3>
                <p>{x[2]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why MEDVOXA */}
      <section className="m-band">
        <div className="m-container">
          <SectionTitle
            eyebrow="Why MEDVOXA"
            title="Billing shouldn't be reactive."
          />

          <div className="m-grid-3">
            <div className="m-pill">
              <b>Prevent problems</b>
              <span>
                Govern claim structure, coding, modifiers and payer rules
                before submission.
              </span>
            </div>

            <div className="m-pill">
              <b>Resolve systematically</b>
              <span>
                Turn denials into categorized, time-bound work with root-cause
                feedback.
              </span>
            </div>

            <div className="m-pill">
              <b>See clearly</b>
              <span>
                Know what was billed, paid, denied, pending and requiring
                action.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Who we serve */}
      <section className="m-section">
        <div className="m-container">
          <SectionTitle
            eyebrow="Who we serve"
            title="Built for practices that want billing handled properly."
            text="MEDVOXA works with U.S. healthcare providers that need a dependable revenue cycle without building every billing function in-house."
          />
          <div className="m-grid-3">
            {[
              ["Independent physician practices", "A dedicated revenue-cycle workflow without the overhead of building every billing function internally.", ["Billing and A/R follow-up handled end to end", "Clear view of what is billed, paid and pending", "Less time on claim rework and payer calls"]],
              ["Specialty groups", "Billing that understands the services being coded, from cardiology and orthopedics to behavioral health and gastroenterology.", ["Specialty-aware coding and modifier checks", "Payer rules applied before submission", "Denial patterns traced to their cause"]],
              ["Multi-provider and multi-location groups", "Consistent governance across providers and locations, with accountability for every claim.", ["One governed workflow across sites", "Work queues with clear owners", "Audit trail for every change"]],
            ].map(([t, d, l], i) => (
              <Reveal key={t as string} delay={i * 90}>
                <div className="m-card m-serve">
                  <h3>{t as string}</h3>
                  <p>{d as string}</p>
                  <ul>{(l as string[]).map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What we do and how it helps */}
      <section className="m-band">
        <div className="m-container">
          <SectionTitle
            eyebrow="What we do"
            title="Every stage of the revenue cycle, and what it means for your practice."
          />
          <div className="m-value">
            <div className="m-value-head"><span>Service</span><span>What we do</span><span>How it helps your practice</span></div>
            {[
              ["01", "Charge capture & coding", "Capture billable services and review CPT, ICD-10, modifiers, place of service and documentation before claims are built.", "Fewer preventable errors at the source, so less rework later."],
              ["02", "Claim scrubbing & submission", "Validate claims against payer-specific edits and file them electronically under controlled review.", "Cleaner claims leave your practice, so fewer rejections and delays."],
              ["03", "Denial management & appeals", "Categorize every denial, work it by deadline, prepare appeals and feed root causes back upstream.", "Denied revenue is pursued systematically, and repeat causes get fixed."],
              ["04", "Payment posting & reconciliation", "Post ERA and EOB data, check contractual adjustments and compare expected with actual payment.", "Underpayments are noticed instead of silently written off."],
              ["05", "Patient billing & A/R", "Run clear patient statements and disciplined follow-up on self-pay and aged balances.", "Patients understand what they owe, and open A/R stays visible."],
              ["06", "Analytics & reporting", "Report on claim status, payer performance, denials, payments and aging.", "You see where revenue stands and what needs action."],
            ].map(([n, t, w, v], i) => (
              <Reveal key={n} delay={i * 50}>
                <div className="m-value-row">
                  <h3><small>{n}</small>{t}</h3>
                  <p>{w}</p>
                  <p className="gain">{v}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="m-actions"><Link href="/services" className="m-btn m-btn-outline">See all services →</Link><Link href="/contact" className="m-btn m-btn-red">Request a Demo →</Link></div>
        </div>
      </section>

      <Onboarding />

      {/* Community Support / Flexible Work */}
      <section className="m-section">
        <div className="m-container">
          <div className="m-card" style={{ padding: 28 }}>
            <div className="m-card-top">
              <span>COMMUNITY SUPPORT</span>
              <span className="m-arrow">↗</span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 1fr) auto",
                gap: 32,
                alignItems: "end",
              }}
            >
              <div>
                <h2
                  style={{
                    fontFamily: "var(--display)",
                    fontSize: "clamp(30px, 4vw, 44px)",
                    lineHeight: 1.05,
                    fontWeight: 500,
                    margin: "0 0 12px",
                  }}
                >
                  Your career.{" "}
                  <em style={{ color: "var(--red)" }}>
                    Your opportunity.
                  </em>
                </h2>

                <p
                  style={{
                    color: "var(--muted)",
                    fontSize: 13,
                    lineHeight: 1.75,
                    maxWidth: 760,
                    margin: 0,
                  }}
                >
                  MEDVOXA supports qualified professionals looking for
                  responsible ways to expand their income through flexible
                  opportunities with us. Opportunities are designed to work
                  alongside existing careers where permitted by employment
                  agreements, confidentiality requirements,
                  conflict-of-interest rules and other professional
                  obligations.
                </p>
              </div>

              <Link
                href="/careers/flexible-work"
                className="m-btn m-btn-outline"
              >
                Explore Flexible Work →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="m-section">
        <div className="m-container m-workflow">
          <div className="m-workflow-copy">
            <Eyebrow>Technology that supports the work</Eyebrow>

            <h2>Intelligent automation. Real-world expertise.</h2>

            <p>
              Automate repeatable revenue-cycle work while keeping experienced
              billing judgment in the loop where payer, documentation and
              exceptions require human insight.
            </p>

            <div className="workflow-list">
              <div>
                <b>Claim governance</b>
                <span>Structured validation</span>
              </div>

              <div>
                <b>Payer intelligence</b>
                <span>Rules and routing</span>
              </div>

              <div>
                <b>Work automation</b>
                <span>Exception queues</span>
              </div>

              <div>
                <b>Audit traceability</b>
                <span>Decision visibility</span>
              </div>
            </div>
          </div>

          <div className="m-workflow-panel">
            <MiniDashboard />
          </div>
        </div>
      </section>

      {/* Founding Practice Program */}
      <section className="m-cta">
        <div className="m-container m-cta-inner">
          <div>
            <Eyebrow>Founding practice program</Eyebrow>

            <h2>Help shape the next generation of healthcare RCM.</h2>

            <p>
              MEDVOXA is onboarding a limited group of independent practices
              and specialty organizations as design and founding partners.
            </p>
          </div>

          <Link href="/founding" className="m-btn m-btn-red">
            Apply for Founding Access →
          </Link>
        </div>
      </section>
    </div>
  );
}