import Link from "next/link";

export type LegalSection = { h: string; p?: string[]; ul?: string[] };

export default function LegalPage({ title, updated, intro, sections }: { title: string; updated: string; intro: string[]; sections: LegalSection[] }) {
  return (
    <div>
      <section className="m-page-hero">
        <div className="m-container">
          <h1 className="m-h1" style={{ fontSize: "clamp(34px,4.4vw,52px)" }}>{title}</h1>
          <p className="m-lead">Last updated: {updated}</p>
        </div>
      </section>
      <section className="m-section">
        <div className="m-container m-prose">
          {intro.map((t) => <p key={t}>{t}</p>)}
          {sections.map((s, i) => (
            <div key={s.h}>
              <h2>{i + 1}. {s.h}</h2>
              {s.p?.map((t) => <p key={t}>{t}</p>)}
              {s.ul && <ul>{s.ul.map((t) => <li key={t}>{t}</li>)}</ul>}
            </div>
          ))}
          <p>Questions about this page? <Link href="/contact">Contact us</Link> or write to hello@medvoxa.com.</p>
        </div>
      </section>
    </div>
  );
}
