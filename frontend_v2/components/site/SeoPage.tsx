import Link from "next/link";
import { PageHero, CTASection } from "@/components/site/Marketing";

export type Sec = { h: string; p?: string[]; ul?: string[]; links?: [string, string][] };
export type Faq = [string, string];

export default function SeoPage({ eyebrow, title, accent, description, sections, faqs, related }: {
  eyebrow: string; title: string; accent?: string; description: string; sections: Sec[]; faqs?: Faq[]; related: [string, string, string][];
}) {
  return (
    <div>
      <PageHero eyebrow={eyebrow} title={title} accent={accent} description={description}
        actions={<><Link href="/contact" className="m-btn m-btn-red">Request a Demo →</Link><Link href="/services" className="m-btn m-btn-outline">All services</Link></>} />
      <section className="m-section">
        <div className="m-container m-article">
          {sections.map((s) => (
            <div key={s.h}>
              <h2>{s.h}</h2>
              {s.p?.map((t) => <p key={t}>{t}</p>)}
              {s.ul && <ul>{s.ul.map((t) => <li key={t}>{t}</li>)}</ul>}
              {s.links && <p className="m-article-links">{s.links.map(([l, h]) => <Link key={h} href={h}>{l} →</Link>)}</p>}
            </div>
          ))}
          {faqs && (
            <div>
              <h2>Frequently asked questions</h2>
              {faqs.map(([q, a]) => <div className="m-faq" key={q}><h3>{q}</h3><p>{a}</p></div>)}
            </div>
          )}
        </div>
      </section>
      <section className="m-band">
        <div className="m-container">
          <div className="m-grid-3">
            {related.map(([t, d, h]) => (
              <Link key={h} href={h} className="m-card-link"><div className="m-card m-feature-card"><div className="m-card-top"><span>RELATED</span><span className="m-arrow">↗</span></div><h3>{t}</h3><p>{d}</p></div></Link>
            ))}
          </div>
        </div>
      </section>
      <CTASection title="Talk to MEDVOXA about your revenue cycle." text="Tell us about your practice and what you want to improve, and we will explain how we would work with you." />
    </div>
  );
}
