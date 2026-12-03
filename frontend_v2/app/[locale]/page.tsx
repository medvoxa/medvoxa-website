import type { Metadata } from "next";
import { pageMeta } from "@/i18n/page-meta";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Reveal from "@/components/site/Reveal";
import Onboarding from "@/components/site/Onboarding";
import { Badge, Eyebrow, MiniDashboard, SectionTitle } from "@/components/site/Marketing";

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMeta(params.locale, "/", "home");
}

export default function Home() {
  const t = useTranslations("homepage");
  const R = (k: string) => t.raw(k) as any[];
  return (
    <div>
      {/* Hero */}
      <section className="m-page-hero m-hero-dark">
        <div className="m-container m-hero-grid">
          <div>
            <div className="m-actions" style={{ marginTop: 0, marginBottom: 18 }}>
              <Badge tone="blue">{t("badge")}</Badge>
            </div>
            <h1 className="m-h1">{t("h1a")} <em>{t("h1b")}</em></h1>
            <p className="m-lead">{t("lead")}</p>
            <div className="m-actions">
              <Link href="/contact" className="m-btn m-btn-red">{t("requestDemo")}</Link>
              <Link href="/services" className="m-btn m-btn-outline">{t("explore")}</Link>
            </div>
            <div className="m-actions" style={{ marginTop: 18 }}>
              <span className="m-badge">{t("tag1")}</span>
              <span className="m-badge">{t("tag2")}</span>
            </div>
          </div>
          <div className="m-hero-aside"><MiniDashboard /></div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="m-trust">
        <div className="m-container m-trust-row">
          {R("trust").map((x) => <div className="m-trust-item" key={x}><span />{x}</div>)}
        </div>
      </section>

      {/* Revenue cycle */}
      <section className="m-section">
        <div className="m-container">
          <SectionTitle eyebrow={t("cycle.eyebrow")} title={t("cycle.title")} text={t("cycle.text")} />
          <div className="m-steps">
            {R("cycle.steps").map((x, i) => (
              <div className="m-step" key={i}>
                <div className="m-step-num">{String(i + 1).padStart(2, "0")}</div>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why MEDVOXA */}
      <section className="m-band">
        <div className="m-container">
          <SectionTitle eyebrow={t("why.eyebrow")} title={t("why.title")} />
          <div className="m-grid-3">
            {R("why.items").map((x) => <div className="m-pill" key={x.t}><b>{x.t}</b><span>{x.d}</span></div>)}
          </div>
        </div>
      </section>

      {/* Who we serve */}
      <section className="m-section">
        <div className="m-container">
          <SectionTitle eyebrow={t("serve.eyebrow")} title={t("serve.title")} text={t("serve.text")} />
          <div className="m-grid-3">
            {R("serve.items").map((x, i) => (
              <Reveal key={x.t} delay={i * 90}>
                <div className="m-card m-serve">
                  <h3>{x.t}</h3>
                  <p>{x.d}</p>
                  <ul>{(x.l as string[]).map((y) => <li key={y}>{y}</li>)}</ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What we do and how it helps */}
      <section className="m-band">
        <div className="m-container">
          <SectionTitle eyebrow={t("what.eyebrow")} title={t("what.title")} />
          <div className="m-value">
            <div className="m-value-head"><span>{t("what.h1")}</span><span>{t("what.h2")}</span><span>{t("what.h3")}</span></div>
            {R("what.rows").map((x, i) => (
              <Reveal key={x.t} delay={i * 50}>
                <div className="m-value-row">
                  <h3><small>{String(i + 1).padStart(2, "0")}</small>{x.t}</h3>
                  <p>{x.w}</p>
                  <p className="gain">{x.v}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="m-actions"><Link href="/services" className="m-btn m-btn-outline">{t("what.all")}</Link><Link href="/contact" className="m-btn m-btn-red">{t("what.demo")}</Link></div>
        </div>
      </section>

      <Onboarding />

      {/* Community Support / Flexible Work */}
      <section className="m-section">
        <div className="m-container">
          <div className="m-card" style={{ padding: 28 }}>
            <div className="m-card-top"><span>{t("community.tag")}</span><span className="m-arrow">↗</span></div>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto", gap: 32, alignItems: "end" }}>
              <div>
                <h2 style={{ fontFamily: "var(--display)", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: 1.05, fontWeight: 500, margin: "0 0 12px" }}>
                  {t("community.h1")} <em style={{ color: "var(--red)" }}>{t("community.h2")}</em>
                </h2>
                <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.75, maxWidth: 760, margin: 0 }}>{t("community.text")}</p>
              </div>
              <Link href="/careers/flexible-work" className="m-btn m-btn-outline">{t("community.cta")}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="m-section">
        <div className="m-container m-workflow">
          <div className="m-workflow-copy">
            <Eyebrow>{t("tech.eyebrow")}</Eyebrow>
            <h2>{t("tech.title")}</h2>
            <p>{t("tech.text")}</p>
            <div className="workflow-list">
              {R("tech.items").map((x) => <div key={x[0]}><b>{x[0]}</b><span>{x[1]}</span></div>)}
            </div>
          </div>
          <div className="m-workflow-panel"><MiniDashboard /></div>
        </div>
      </section>

      {/* Founding Practice Program */}
      <section className="m-cta">
        <div className="m-container m-cta-inner">
          <div>
            <Eyebrow>{t("founding.eyebrow")}</Eyebrow>
            <h2>{t("founding.title")}</h2>
            <p>{t("founding.text")}</p>
          </div>
          <Link href="/founding" className="m-btn m-btn-red">{t("founding.cta")}</Link>
        </div>
      </section>
    </div>
  );
}
