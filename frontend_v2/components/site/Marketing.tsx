import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import LiveDashboard from "@/components/site/LiveDashboard";

export function Badge({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "red" | "green" | "blue" }) {
  return <span className={`m-badge m-badge-${tone}`}><span className="m-badge-dot" />{children}</span>;
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <div className="m-eyebrow"><span />{children}</div>;
}

export function PageHero({ eyebrow, title, accent, description, actions, aside }: {
  eyebrow: string; title: React.ReactNode; accent?: React.ReactNode; description: string;
  actions?: React.ReactNode; aside?: React.ReactNode;
}) {
  return <section className="m-page-hero"><div className="m-container m-hero-grid"><div>
    <Eyebrow>{eyebrow}</Eyebrow>
    <h1 className="m-h1">{title} {accent && <em>{accent}</em>}</h1>
    <p className="m-lead">{description}</p>
    {actions && <div className="m-actions">{actions}</div>}
  </div>{aside && <div className="m-hero-aside">{aside}</div>}</div></section>;
}

export function SectionTitle({ eyebrow, title, text, center = false }: { eyebrow?: string; title: React.ReactNode; text?: string; center?: boolean }) {
  return <div className={`m-section-title ${center ? "center" : ""}`}>{eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}<h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

export function FeatureCard({ index, title, text, href }: { index?: string; title: string; text: string; href?: string }) {
  const content = <div className="m-card m-feature-card"><div className="m-card-top"><span>{index || ""}</span><span className="m-arrow">↗</span></div><h3>{title}</h3><p>{text}</p></div>;
  return href ? <Link href={href} className="m-card-link">{content}</Link> : content;
}

export function MiniDashboard() {
  return <LiveDashboard />;
}

export function CTASection({ title, text, href = "/contact", label }: { title: string; text: string; href?: string; label?: string }) {
  const t = useTranslations("common.shared");
  return <section className="m-cta"><div className="m-container m-cta-inner"><div><Eyebrow>{t("ctaEyebrow")}</Eyebrow><h2>{title}</h2><p>{text}</p></div><Link href={href} className="m-btn m-btn-red">{label ?? t("requestDemo")} <span>→</span></Link></div></section>;
}
