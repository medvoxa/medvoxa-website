"use client";
import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronDown, Check } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { englishOnlyRoutes } from "@/i18n/config";

const OPTIONS = [
  { code: "en", label: "English", lang: "en" },
  { code: "es", label: "Español", lang: "es" },
] as const;

export default function LanguageSelector({ onNavigate }: { onNavigate?: () => void }) {
  const t = useTranslations("common.language");
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const englishOnly = englishOnlyRoutes.some((r) => pathname === r || pathname.startsWith(r + "/"));

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <div className="lang-select" ref={ref}>
      <button type="button" className="lang-btn" aria-expanded={open} aria-haspopup="true" aria-label={`${t("label")}: ${OPTIONS.find((o) => o.code === locale)?.label ?? "English"}`} onClick={() => setOpen(!open)}>
        <span lang={locale}>{OPTIONS.find((o) => o.code === locale)?.label ?? "English"}</span><ChevronDown size={14} aria-hidden="true" />
      </button>
      {open && (
        <ul className="lang-menu">
          {OPTIONS.map((o) => (
            <li key={o.code}>
              <Link
                href={englishOnly ? "/" : pathname}
                locale={o.code}
                lang={o.lang}
                hrefLang={o.lang}
                aria-current={o.code === locale ? "true" : undefined}
                onClick={() => { setOpen(false); onNavigate?.(); }}
              >
                <span>{o.label}</span>{o.code === locale && <Check size={14} aria-hidden="true" />}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
