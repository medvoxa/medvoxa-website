import { useTranslations } from "next-intl";
import NextLink from "next/link";
import { Link } from "@/i18n/navigation";

const ENGLISH_ONLY = ["/privacy", "/terms"];
const SmartLink = ({ href, children, ...rest }: { href: string; children: React.ReactNode; className?: string }) =>
  ENGLISH_ONLY.includes(href) ? <NextLink href={href} hrefLang="en" {...rest}>{children}</NextLink> : <Link href={href} {...rest}>{children}</Link>;
import { PageHero, CTASection } from "@/components/site/Marketing";

export type Sec = { h: string; p?: string[]; ul?: string[]; links?: [string, string][] };
export type Faq = [string, string];

export default function SeoPage({ eyebrow, title, accent, description, sections, faqs, related }: {
  eyebrow: string; title: string; accent?: string; description: string; sections: Sec[]; faqs?: Faq[]; related: [string, string, string][];
}) {
  const t = useTranslations("common.shared");
  return (
    <div>
      <PageHero eyebrow={eyebrow} title={title} accent={accent} description={description}
        actions={<><Link href="/contact" className="m-btn m-btn-red">{t("requestDemo")} →</Link><Link href="/services" className="m-btn m-btn-outline">{t("allServices")}</Link></>} />
      <section className="m-section">
        <div className="m-container m-article">
          {sections.map((s) => (
            <div key={s.h}>
              <h2>{s.h}</h2>
              {s.p?.map((x) => <p key={x}>{x}</p>)}
              {s.ul && <ul>{s.ul.map((x) => <li key={x}>{x}</li>)}</ul>}
              {s.links && <p className="m-article-links">{s.links.map(([l, h]) => <SmartLink key={h} href={h}>{l} →</SmartLink>)}</p>}
            </div>
          ))}
          {faqs && (
            <div>
              <h2>{t("faqTitle")}</h2>
              {faqs.map(([q, a]) => <div className="m-faq" key={q}><h3>{q}</h3><p>{a}</p></div>)}
            </div>
          )}
        </div>
      </section>
      <section className="m-band">
        <div className="m-container">
          <div className="m-grid-3">
            {related.map(([rt, d, h]) => (
              <SmartLink key={h} href={h} className="m-card-link"><div className="m-card m-feature-card"><div className="m-card-top"><span>{t("related")}</span><span className="m-arrow">↗</span></div><h3>{rt}</h3><p>{d}</p></div></SmartLink>
            ))}
          </div>
        </div>
      </section>
      <CTASection title={t("ctaTitle")} text={t("ctaText")} />
    </div>
  );
}
