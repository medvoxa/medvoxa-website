import type { Metadata } from "next";
import { pageMeta } from "@/i18n/page-meta";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { PageHero, SectionTitle, FeatureCard, MiniDashboard, CTASection } from "@/components/site/Marketing";
export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMeta(params.locale, "/solutions/rcm-automation", "solutions_rcm-automation");
}

export default function RCMAutomation() {
  const t = useTranslations("solutions.autoPage");
  const R = (k: string) => t.raw(k) as any[];
  const c = useTranslations("common.shared");
  const n = (i: number) => String(i + 1).padStart(2, "0");
  return (
    <div>
      <PageHero eyebrow={t("eyebrow")} title={<>{t("h1a")} <em>{t("h1b")}</em></>} description={t("lead")} aside={<MiniDashboard />} />
      <section className="m-section"><div className="m-container">
        <SectionTitle eyebrow={t("layer.eyebrow")} title={t("layer.title")} />
        <div className="m-grid-3">{R("layer.items").map((x, i) => <FeatureCard key={i} index={n(i)} title={x.t} text={x.d} />)}</div>
      </div></section>
      <section className="m-band"><div className="m-container m-workflow">
        <div>
          <SectionTitle eyebrow={t("human.eyebrow")} title={t("human.title")} text={t("human.text")} />
          <div className="m-grid-2">
            <div className="m-pill"><b>{t("human.automated.t")}</b><span>{t("human.automated.d")}</span></div>
            <div className="m-pill"><b>{t("human.reviewed.t")}</b><span>{t("human.reviewed.d")}</span></div>
          </div>
        </div>
        <div className="m-workflow-panel"><MiniDashboard /></div>
      </div></section>
      <section className="m-section">
        <div className="m-container m-article">
          {R("article.sections").map((s) => (
            <div key={s.h}>
              <h2>{s.h}</h2>
              {s.p?.map((x: string) => <p key={x}>{x}</p>)}
              {s.ul && <ul>{s.ul.map((x: string) => <li key={x}>{x}</li>)}</ul>}
              {s.links && <p className="m-article-links">{s.links.map(([l, h]: [string, string]) => <Link key={h} href={h as any}>{l} →</Link>)}</p>}
            </div>
          ))}
          <div>
            <h2>{c("faqTitle")}</h2>
            {R("article.faqs").map(([q, a]) => <div className="m-faq" key={q}><h3>{q}</h3><p>{a}</p></div>)}
          </div>
        </div>
      </section>
      <CTASection title={t("cta.title")} text={t("cta.text")} />
    </div>
  );
}
