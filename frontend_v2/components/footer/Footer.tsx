import NextLink from "next/link";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const GROUPS = {
  services: [["rcmServices", "/services"], ["medicalBilling", "/medical-billing-services"], ["denialManagement", "/denial-management"], ["claimScrubbing", "/claim-scrubbing"], ["paymentPosting", "/payment-posting-and-reconciliation"], ["arFollowUp", "/accounts-receivable-follow-up"]],
  solutions: [["forPractices", "/rcm-for-independent-practices"], ["forSpecialty", "/solutions"], ["rcmAutomation", "/solutions/rcm-automation"], ["intelligentClaims", "/solutions/intelligent-claims"], ["specialtyPractices", "/rcm-for-specialty-practices"]],
  company: [["about", "/company"], ["providers", "/providers"], ["pricing", "/pricing"], ["careers", "/careers"], ["contact", "/contact"]],
  resources: [["security", "/security"], ["specialties", "/specialties"], ["hipaa", "/hipaa-and-medical-billing"], ["founding", "/founding"], ["privacy", "/privacy"], ["terms", "/terms"]],
} as const;
const ENGLISH_ONLY = ["/privacy", "/terms"];

export default function Footer() {
  const t = useTranslations("footer");
  return (
    <footer className="site-footer">
      <div className="m-container footer-main">
        <div className="footer-brand">
          <img src="/logo-dark.svg" alt="MEDVOXA" />
          <p>{t("blurb")}</p>
          <div className="footer-status"><span />{t("status")}</div>
          <a href="mailto:hello@medvoxa.com">hello@medvoxa.com</a>
        </div>
        <div className="footer-groups">
          {Object.entries(GROUPS).map(([name, links]) => (
            <div key={name}>
              <h4>{t(`groups.${name}`)}</h4>
              {links.map(([key, href]) => ENGLISH_ONLY.includes(href)
                ? <NextLink key={key} href={href} hrefLang="en">{t(`links.${key}`)}</NextLink>
                : <Link key={key} href={href}>{t(`links.${key}`)}</Link>)}
            </div>
          ))}
        </div>
      </div>
      <div className="m-container footer-bottom">
        <span>© {new Date().getFullYear()} MEDVOXA. {t("rights")}</span>
        <span>{t("cpt")}</span>
      </div>
    </footer>
  );
}
