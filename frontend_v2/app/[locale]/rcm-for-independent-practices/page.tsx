import type { Metadata } from "next";
import { pageMeta } from "@/i18n/page-meta";
import { useTranslations } from "next-intl";
import SeoPage from "@/components/site/SeoPage";
export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMeta(params.locale, "/rcm-for-independent-practices", "rcm-for-independent-practices");
}

export default function Page() {
  const t = useTranslations("seoPages.rcm-for-independent-practices");
  return (
    <SeoPage
      eyebrow={t("eyebrow")}
      title={t("title")}
      accent={t("accent")}
      description={t("description")}
      sections={t.raw("sections")}
      faqs={t.raw("faqs")}
      related={t.raw("related")}
    />
  );
}
