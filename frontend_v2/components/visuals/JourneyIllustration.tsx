import { useTranslations } from "next-intl";

const STAGES = ["intake", "review", "submit", "payment"] as const;

export default function JourneyIllustration() {
  const t = useTranslations("common.journey");
  return (
    <figure className="journey" role="img" aria-label={t("alt")}>
      <svg viewBox="0 0 460 360" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="jg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eff6ff" /><stop offset="1" stopColor="#f0f9ff" /></linearGradient>
        </defs>
        <rect x="1" y="1" width="458" height="358" rx="20" fill="url(#jg)" stroke="#cfe0ff" />
        {/* clinic building */}
        <g transform="translate(34 58)">
          <rect x="0" y="22" width="74" height="86" rx="6" fill="#fff" stroke="#0b2a6b" strokeWidth="2" />
          <rect x="24" y="0" width="26" height="26" rx="4" fill="#fff" stroke="#0b2a6b" strokeWidth="2" />
          <path d="M37 6v14M30 13h14" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
          <rect x="12" y="38" width="14" height="14" rx="2" fill="#dbeafe" /><rect x="48" y="38" width="14" height="14" rx="2" fill="#dbeafe" />
          <rect x="12" y="62" width="14" height="14" rx="2" fill="#dbeafe" /><rect x="48" y="62" width="14" height="14" rx="2" fill="#dbeafe" />
          <rect x="29" y="82" width="16" height="26" rx="2" fill="#2563eb" />
        </g>
        {/* journey path */}
        <path d="M120 150 C 180 150, 190 100, 250 100 S 330 190, 392 190" fill="none" stroke="#2563eb" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
        {/* stage markers */}
        {[[150, 140], [225, 106], [300, 150], [380, 188]].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="15" fill="#fff" stroke="#2563eb" strokeWidth="2" />
            <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#0b2a6b">{i + 1}</text>
          </g>
        ))}
        {/* hand-holding: guide beside the provider */}
        <g transform="translate(60 236)">
          <circle cx="22" cy="22" r="20" fill="#0b2a6b" />
          <path d="M12 24l7 7 13-15" fill="none" stroke="#67e8f9" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M44 24h46" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
          <circle cx="112" cy="22" r="16" fill="#fff" stroke="#0b2a6b" strokeWidth="2" />
          <circle cx="112" cy="17" r="5" fill="#0b2a6b" /><path d="M102 32c2-7 18-7 20 0" fill="#0b2a6b" />
          <path d="M92 24h4" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
        </g>
        <text x="60" y="296" fontSize="11" fontWeight="700" fill="#0b2a6b">{t("guide")}</text>
        <text x="156" y="296" fontSize="11" fontWeight="700" fill="#0b2a6b">{t("provider")}</text>
      </svg>
      <ol className="journey-stages">
        {STAGES.map((s, i) => <li key={s}><b>{i + 1}</b><span>{t(`stages.${s}`)}</span></li>)}
      </ol>
    </figure>
  );
}
