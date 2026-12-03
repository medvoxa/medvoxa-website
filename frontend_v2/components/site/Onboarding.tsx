import { useTranslations } from "next-intl";
import { SectionTitle } from "@/components/site/Marketing";
import Reveal from "@/components/site/Reveal";

export default function Onboarding() {
  const t = useTranslations("common.onboarding");
  const steps = Array.from({ length: 7 }, (_, i) => i);
  return (
    <section className="m-section" id="onboarding">
      <div className="m-container">
        <SectionTitle eyebrow={t("eyebrow")} title={t("title")} text={t("text")} />
        <div className="m-onb">
          {steps.map((i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="m-onb-step"><span>{String(i + 1).padStart(2, "0")}</span><div><h3>{t(`steps.${i}.t`)}</h3><p>{t(`steps.${i}.d`)}</p></div></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
