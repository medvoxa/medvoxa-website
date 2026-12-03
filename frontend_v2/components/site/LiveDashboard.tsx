"use client";
import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";

// SAMPLE DATA ONLY. These figures are illustrative and are not MEDVOXA customer results.
const RANGES = {
  "7D": { rev: 0.58, den: 7.9, col: 0.43, ar: 396, bars: [34, 48, 41, 63, 55, 71, 84], ready: 312, work: 41, posted: 96 },
  "30D": { rev: 2.45, den: 7.6, col: 1.82, ar: 412, bars: [30, 43, 36, 62, 55, 78, 92], ready: 1248, work: 86, posted: 392 },
  "90D": { rev: 7.12, den: 7.2, col: 5.31, ar: 428, bars: [28, 39, 47, 58, 66, 79, 95], ready: 3710, work: 238, posted: 1184 },
} as const;
type K = keyof typeof RANGES;

function useTween(target: number, run: boolean, reduced: boolean) {
  const [v, setV] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    if (!run) return;
    if (reduced) { setV(target); from.current = target; return; }
    const start = from.current, t0 = performance.now(), dur = 1000;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      const cur = start + (target - start) * e;
      setV(cur); from.current = cur;
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, run, reduced]);
  return v;
}

export default function LiveDashboard() {
  const t = useTranslations("common.dashboard");
  const locale = useLocale();
  const FEED = [0, 1, 2, 3].map((i) => t(`feed.${i}`));
  const root = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [range, setRange] = useState<K>("30D");
  const [feed, setFeed] = useState(0);
  const d = RANGES[range];

  useEffect(() => {
    const r = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(r);
    const el = root.current;
    if (!el || !("IntersectionObserver" in window)) { setSeen(true); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setSeen(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setFeed((i) => (i + 1) % 4), 3200);
    return () => window.clearInterval(id);
  }, [reduced]);

  const rev = useTween(d.rev, seen, reduced), den = useTween(d.den, seen, reduced), col = useTween(d.col, seen, reduced);
  const ar = useTween(d.ar, seen, reduced), ready = useTween(d.ready, seen, reduced), work = useTween(d.work, seen, reduced), posted = useTween(d.posted, seen, reduced);
  const n = (x: number) => Math.round(x).toLocaleString(locale === "es" ? "es-US" : "en-US");
  const dec = (x: number, d: number) => x.toLocaleString(locale === "es" ? "es-US" : "en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

  return (
    <div className="ld" ref={root}>
      <div className="ld-head">
        <span className="ld-brand">MEDVOXA</span>
        <span className="ld-sample"><i />{t("sample")}</span>
      </div>
      <div className="ld-top">
        <div><small>{t("overview")}</small><strong>${dec(rev, 2)}M</strong></div>
        <div className="ld-tabs" role="tablist" aria-label={t("range")}>
          {(Object.keys(RANGES) as K[]).map((k) => (
            <button key={k} role="tab" aria-selected={k === range} className={k === range ? "on" : ""} onClick={() => setRange(k)}>{k}</button>
          ))}
        </div>
      </div>
      <div className="ld-kpis">
        <div><b>{dec(den, 1)}%</b><small>{t("denialRate")}</small></div>
        <div><b>${dec(col, 2)}M</b><small>{t("collections")}</small></div>
        <div><b>${n(ar)}K</b><small>{t("ar")}</small></div>
      </div>
      <div className="ld-chart">
        <div className="ld-cl">{t("trend")}</div>
        <div className="ld-bars">
          {d.bars.map((h, i) => (
            <span key={i} style={{ height: seen ? `${h}%` : "4%", transitionDelay: `${i * 60}ms` }} />
          ))}
        </div>
      </div>
      <div className="ld-rows">
        <span><b />{t("ready")} <strong>{n(ready)}</strong></span>
        <span><b />{t("inWork")} <strong>{n(work)}</strong></span>
        <span><b />{t("posted")} <strong>{n(posted)}</strong></span>
      </div>
      <div className="ld-feed" aria-hidden="true">
        {FEED.map((t, i) => <span key={t} className={i === feed ? "on" : ""}>{t}</span>)}
      </div>
    </div>
  );
}
