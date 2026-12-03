import type { Metadata } from "next";
import { pageMeta } from "@/i18n/page-meta";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CTASection, Eyebrow, FeatureCard, SectionTitle } from "@/components/site/Marketing";
export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMeta(params.locale, "/careers/flexible-work", "careers_flexible-work");
}

export default function FlexibleWork() {
  const t = useTranslations("careers.flexPage");
  const R = (k: string) => t.raw(k) as any[];
  const n = (i: number) => String(i + 1).padStart(2, "0");
  return (
    <div>
      <section className="m-page-hero"><div className="m-container m-hero-grid">
        <div>
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h1 className="m-h1">{t("h1a")} <em>{t("h1b")}</em></h1>
          <p className="m-lead">{t("lead")}</p>
          <div className="m-actions">
            <Link href="/contact" className="m-btn m-btn-red">{t("explore")}</Link>
            <Link href="/careers" className="m-btn m-btn-outline">{t("view")}</Link>
          </div>
        </div>
        <div className="m-hero-aside"><div className="m-card" style={{ padding: 24 }}>
          <div className="m-card-top"><span>{t("aside.tag")}</span><span className="m-arrow">↗</span></div>
          <h3 style={{ fontFamily: "var(--display)", fontSize: 28, fontWeight: 500, lineHeight: 1.12, margin: "0 0 10px" }}>{t("aside.title")}</h3>
          <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.7, margin: 0 }}>{t("aside.text")}</p>
        </div></div>
      </div></section>
      <section className="m-trust"><div className="m-container m-trust-row">{R("trust").map((x) => <div className="m-trust-item" key={x}><span />{x}</div>)}</div></section>
      <section className="m-section"><div className="m-container">
        <SectionTitle eyebrow={t("why.eyebrow")} title={t("why.title")} text={t("why.text")} />
        <div className="m-grid-3">{R("why.items").map((x, i) => <FeatureCard key={i} index={n(i)} title={x.t} text={x.d} />)}</div>
      </div></section>
      <section className="m-band"><div className="m-container">
        <SectionTitle eyebrow={t("who.eyebrow")} title={t("who.title")} text={t("who.text")} />
        <div className="m-grid-2">{R("who.items").map((x, i) => <FeatureCard key={i} index={n(i)} title={x.t} text={x.d} />)}</div>
      </div></section>
      <section className="m-section"><div className="m-container">
        <SectionTitle eyebrow={t("how.eyebrow")} title={t("how.title")} />
        <div className="m-steps">{R("how.steps").map((x, i) => <div className="m-step" key={i}><div className="m-step-num">{n(i)}</div><h3>{x.t}</h3><p>{x.d}</p></div>)}</div>
      </div></section>
      <section className="m-band"><div className="m-container">
        <SectionTitle eyebrow={t("std.eyebrow")} title={t("std.title")} text={t("std.text")} />
        <div className="m-grid-2">{R("std.items").map((x, i) => <FeatureCard key={i} index={n(i)} title={x.t} text={x.d} />)}</div>
      </div></section>
      <CTASection title={t("cta.title")} text={t("cta.text")} label={t("cta.label")} />
    </div>
  );
}
