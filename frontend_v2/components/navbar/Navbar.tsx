"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { LayoutDashboard, Menu, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import LanguageSelector from "./LanguageSelector";

const NAV = [
  ["services", "/services"], ["solutions", "/solutions"], ["specialties", "/specialties"],
  ["pricing", "/pricing"], ["company", "/company"], ["careers", "/careers"],
] as const;

function portalUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_CLIENT_PORTAL_URL;
  if (!raw) return null;
  try { const u = new URL(raw); return u.protocol === "https:" ? u.toString() : null; } catch { return null; }
}

export default function Navbar() {
  const t = useTranslations("navigation");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const portal = portalUrl();
  useEffect(() => { const f = () => setScrolled(window.scrollY > 8); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); }; document.addEventListener("keydown", k); return () => document.removeEventListener("keydown", k); }, []);
  const close = () => setOpen(false);
  const PortalLink = ({ cls }: { cls: string }) => portal ? (
    <a href={portal} className={cls} target="_blank" rel="noopener noreferrer" onClick={close}><LayoutDashboard size={15} aria-hidden="true" />{t("clientPortal")}</a>
  ) : (
    <Link href="/login" className={cls} onClick={close}><LayoutDashboard size={15} aria-hidden="true" />{t("clientPortal")}</Link>
  );
  return <>
    <header className={`site-nav ${scrolled ? "is-scrolled" : ""}`}>
      <div className="m-container nav-inner">
        <Link href="/" className="nav-logo" aria-label="MEDVOXA"><Image src="/logo.svg" alt="MEDVOXA" width={160} height={38} priority /></Link>
        <nav className="nav-links" aria-label={t("primary")}>{NAV.map(([k, href]) => <Link key={href} href={href}>{t(k)}</Link>)}</nav>
        <div className="nav-actions">
          <PortalLink cls="m-btn m-btn-outline m-btn-sm nav-portal" />
          <LanguageSelector />
          <Link href="/contact" className="m-btn m-btn-red m-btn-sm">{t("requestDemo")}</Link>
        </div>
        <button className="nav-toggle" aria-label={open ? t("closeMenu") : t("openMenu")} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>
    </header>
    {open && <div className="mobile-menu" id="mobile-menu"><div className="mobile-menu-inner">
      {NAV.map(([k, href]) => <Link key={href} href={href} onClick={close}>{t(k)}<span>↗</span></Link>)}
      <div className="mobile-actions">
        <PortalLink cls="m-btn m-btn-outline" />
        <div className="mobile-lang"><LanguageSelector onNavigate={close} /></div>
        <Link href="/contact" className="m-btn m-btn-red" onClick={close}>{t("requestDemo")}</Link>
      </div>
    </div></div>}
    <div className="nav-spacer" />
  </>;
}
