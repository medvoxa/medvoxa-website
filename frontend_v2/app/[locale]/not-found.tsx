import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("errors.notFound");
  return (
    <section className="m-page-hero" style={{ minHeight: "55vh", display: "grid", placeItems: "center" }}>
      <div className="m-container" style={{ textAlign: "center" }}>
        <div className="m-eyebrow" style={{ justifyContent: "center" }}><span />{t("eyebrow")}</div>
        <h1 className="m-h1" style={{ margin: "0 auto 15px" }}>{t("h1a")} <em>{t("h1b")}</em></h1>
        <p className="m-lead" style={{ margin: "0 auto" }}>{t("text")}</p>
        <div className="m-actions" style={{ justifyContent: "center" }}>
          <Link href="/" className="m-btn m-btn-red">{t("home")}</Link>
          <Link href="/contact" className="m-btn m-btn-outline">{t("contact")}</Link>
        </div>
      </div>
    </section>
  );
}
