"use client";
// Visual preview of the MEDVOXA app sign-in screen for the marketing site.
// It is NOT connected to any authentication service: no request is made and no credential is stored or transmitted.
// Copied from the app sign-in screen so the brand matches; keep in sync manually.

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";

const PROMISES = [
  "Stop denials before the claim is sent.",
  "See every payment and every denial in one place.",
  "Trace every change on every claim.",
];

const CHIPS: { cls: string; work: string; done: string; delay: string }[] = [
  { cls: "mvl-c1", work: "Checking claim…", done: "Clean, ready to send", delay: "0s" },
  { cls: "mvl-c2", work: "Sending to payer…", done: "Accepted by the payer", delay: "-2.2s" },
  { cls: "mvl-c3", work: "Reading remittance…", done: "Payment posted", delay: "-4.4s" },
  { cls: "mvl-c4", work: "Scanning denial risk…", done: "Denial stopped before sending", delay: "-6.6s" },
];

const STEPS = [
  { n: "1", t: "Capture", s: "Superbill read" },
  { n: "2", t: "Check", s: "Rules applied" },
  { n: "3", t: "Submit", s: "Clean claims only" },
  { n: "4", t: "Get paid", s: "Payments posted" },
];

export default function LoginPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [shake, setShake] = useState(0);
  const [caps, setCaps] = useState(false);
  const [greeting, setGreeting] = useState("Welcome back");
  const [promise, setPromise] = useState(0);

  useEffect(() => {
    const h = new Date().getHours();
    setGreeting(h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening");
    if (window.matchMedia("(pointer: fine)").matches) emailRef.current?.focus();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setPromise((i) => (i + 1) % PROMISES.length), 4200);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const w = window.innerWidth || 1;
        const h = window.innerHeight || 1;
        root.style.setProperty("--mx", String((e.clientX / w) * 2 - 1));
        root.style.setProperty("--my", String((e.clientY / h) * 2 - 1));
        root.style.setProperty("--sx", `${e.clientX}px`);
        root.style.setProperty("--sy", `${e.clientY}px`);
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  function trackCaps(e: KeyboardEvent<HTMLInputElement>) {
    setCaps(e.getModifierState("CapsLock"));
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (busy || !email.trim() || !password) return;
    // Preview only: nothing is sent anywhere and nothing is stored.
    setPassword("");
    setError("Sign-in is not available on this website. Practices sign in through the secure MEDVOXA app link provided during onboarding.");
    setShake((n) => n + 1);
  }

  return (
    <div ref={rootRef} className="mvl-root">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mvl-grid" aria-hidden="true" />
      <div className="mvl-glow mvl-g1" aria-hidden="true" />
      <div className="mvl-glow mvl-g2" aria-hidden="true" />
      <div className="mvl-spot" aria-hidden="true" />

      <div className="mvl-brand">
        <Logo size={38} />
        <div>
          <b>MEDVOXA</b>
          <small>REVENUE OS</small>
        </div>
      </div>

      {CHIPS.map((c) => (
        <div key={c.cls} className={`mvl-chip ${c.cls}`} aria-hidden="true">
          <div className="mvl-chip-in">
            <span className="mvl-chip-ico">
              <span className="mvl-spinner" style={{ animationDelay: c.delay }} />
              <span className="mvl-tick" style={{ animationDelay: c.delay }}><IconCheck /></span>
            </span>
            <span className="mvl-chip-txt">
              <span className="mvl-chip-a" style={{ animationDelay: c.delay }}>{c.work}</span>
              <span className="mvl-chip-b" style={{ animationDelay: c.delay }}>{c.done}</span>
            </span>
          </div>
        </div>
      ))}

      <header className="mvl-head">
        <h1>
          Send claims that
          <br />
          <span>get paid the first time.</span>
        </h1>
        <p className="mvl-promise" aria-live="off">
          {PROMISES.map((p, i) => (
            <span key={p} className={i === promise ? "on" : ""}>{p}</span>
          ))}
        </p>
      </header>

      <form onSubmit={submit} className="mvl-card" noValidate>
        <div key={shake} className={shake ? "mvl-shake" : ""}>
          <h2>{greeting}</h2>
          <p className="mvl-sub">Sign in to continue to your workspace.</p>

          <label htmlFor="email">Email</label>
          <div className="mvl-f">
            <span className="mvl-fi"><IconMail /></span>
            <input
              ref={emailRef} id="email" name="email" type="email" inputMode="email" autoComplete="username" required
              value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@practice.com"
              aria-invalid={error ? true : undefined}
            />
          </div>

          <label htmlFor="password">Password</label>
          <div className="mvl-f">
            <span className="mvl-fi"><IconLock /></span>
            <input
              id="password" name="password" type={show ? "text" : "password"} autoComplete="current-password" required
              value={password} onChange={(e) => setPassword(e.target.value)} onKeyDown={trackCaps} onKeyUp={trackCaps}
              onBlur={() => setCaps(false)} placeholder="Your password" aria-invalid={error ? true : undefined}
            />
            <button type="button" className="mvl-eye" onClick={() => setShow((v) => !v)} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show}>
              {show ? <IconEyeOff /> : <IconEye />}
            </button>
          </div>
          {caps && <div className="mvl-hint" role="status">Caps Lock is on.</div>}

          {error && (
            <div role="alert" className="mvl-err">
              <IconAlert />
              <span>{error}</span>
            </div>
          )}

          <button type="submit" className={`mvl-btn${done ? " ok" : ""}`} disabled={busy || done || !email.trim() || !password}>
            <span className="mvl-bar" aria-hidden="true" />
            {done ? (<><IconCheck />Signed in</>) : busy ? (<><span className="mvl-btn-spin" aria-hidden="true" />Signing in…</>) : "Sign in"}
          </button>

          <p className="mvl-help">Access is provided to onboarded practices. <Link href="/contact" style={{ color: "#2563eb", fontWeight: 600 }}>Request a demo</Link></p>
        </div>
      </form>

      <ol className="mvl-steps" aria-label="How a claim moves through MEDVOXA">
        <span className="mvl-run" aria-hidden="true" />
        {STEPS.map((s, i) => (
          <li key={s.t} className="mvl-st">
            <i style={{ animationName: `mvlNode${i + 1}` }}>{s.n}</i>
            {s.t}
            <em>{s.s}</em>
          </li>
        ))}
      </ol>

      <Link href="/" className="mvl-back">← Back to medvoxa.com</Link>
      <div className="mvl-foot">© {new Date().getFullYear()} MEDVOXA. All rights reserved.</div>
    </div>
  );
}

const CSS = `
.mvl-root{z-index:200;--mx:0;--my:0;--sx:50vw;--sy:40vh;position:fixed;inset:0;z-index:200;overflow-x:hidden;overflow-y:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(8px,2vh,22px);padding:clamp(54px,9vh,84px) 16px clamp(28px,5vh,44px);color:#fff;font-family:var(--font-ui),Inter,'Segoe UI',system-ui,sans-serif;background:linear-gradient(135deg,#071a3f 0%,#0b2a6b 48%,#123f9a 100%)}
@supports (height:100dvh){.mvl-root{height:100dvh}}
.mvl-grid{position:fixed;inset:0;pointer-events:none;background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:44px 44px;-webkit-mask-image:radial-gradient(ellipse at 50% 45%,#000 20%,transparent 72%);mask-image:radial-gradient(ellipse at 50% 45%,#000 20%,transparent 72%)}
.mvl-glow{position:fixed;border-radius:50%;filter:blur(90px);pointer-events:none}
.mvl-g1{width:460px;height:460px;background:#22d3ee;top:-170px;right:-120px;opacity:.28;animation:mvlDrift 14s ease-in-out infinite alternate}
.mvl-g2{width:420px;height:420px;background:#3b82f6;bottom:-190px;left:-130px;opacity:.42;animation:mvlDrift 17s ease-in-out infinite alternate-reverse}
.mvl-spot{position:fixed;inset:0;pointer-events:none;background:radial-gradient(420px circle at var(--sx) var(--sy),rgba(103,232,249,.16),transparent 70%)}
@keyframes mvlDrift{to{transform:translate(40px,30px) scale(1.12)}}
.mvl-brand{position:fixed;top:clamp(12px,3vh,26px);left:clamp(14px,3vw,34px);display:flex;align-items:center;gap:10px;z-index:2}
.mvl-brand b{display:block;font-size:19px;font-weight:800;letter-spacing:-.01em;line-height:1}
.mvl-brand small{display:block;margin-top:3px;font-size:9.5px;font-weight:700;letter-spacing:.28em;color:#67e8f9}
.mvl-head{position:relative;text-align:center;max-width:640px;animation:mvlUp .7s both}
.mvl-head h1{font-size:clamp(22px,4.2vh + 1.2vw,46px);line-height:1.1;font-weight:800;letter-spacing:-.02em}
.mvl-head h1 span{background:linear-gradient(90deg,#67e8f9,#93c5fd);-webkit-background-clip:text;background-clip:text;color:transparent}
.mvl-promise{position:relative;height:1.6em;margin-top:8px;font-size:clamp(12.5px,1.9vh,15px);color:#c7dcff}
.mvl-promise span{position:absolute;left:0;right:0;opacity:0;transform:translateY(6px);transition:opacity .6s,transform .6s}
.mvl-promise span.on{opacity:1;transform:none}
.mvl-card{position:relative;width:100%;max-width:392px;background:#fff;color:#0f172a;border-radius:18px;padding:clamp(16px,3vh,28px) clamp(18px,3vw,28px);box-shadow:0 30px 70px -20px rgba(2,12,40,.7);animation:mvlUp .7s .1s both;transition:transform .25s ease-out}
@media (hover:hover) and (pointer:fine){.mvl-card{transform:perspective(900px) rotateX(calc(var(--my) * -2.5deg)) rotateY(calc(var(--mx) * 3deg))}}
.mvl-card h2{font-size:clamp(17px,2.6vh,21px);font-weight:700;letter-spacing:-.01em}
.mvl-sub{margin-top:4px;font-size:13px;color:#475569}
.mvl-card label{display:block;margin:clamp(10px,2vh,16px) 0 5px;font-size:12.5px;font-weight:600;color:#334155}
.mvl-f{position:relative}
.mvl-fi{position:absolute;left:12px;top:50%;transform:translateY(-50%);color:#64748b;display:flex;pointer-events:none}
.mvl-f input{width:100%;height:clamp(38px,5.4vh,44px);border:1px solid #cbd5e1;border-radius:10px;padding:0 40px 0 38px;font:inherit;font-size:14px;color:#0f172a;outline:0;transition:border-color .15s,box-shadow .15s;background:#fff}
.mvl-f input::placeholder{color:#94a3b8}
.mvl-f input:focus{border-color:#2563eb;box-shadow:0 0 0 4px rgba(37,99,235,.15)}
.mvl-f input[aria-invalid="true"]{border-color:#ef4444}
.mvl-eye{position:absolute;right:6px;top:50%;transform:translateY(-50%);width:32px;height:32px;border:0;border-radius:8px;background:transparent;color:#64748b;display:flex;align-items:center;justify-content:center;cursor:pointer}
.mvl-eye:hover{background:#f1f5f9}
.mvl-eye:focus-visible{outline:2px solid #2563eb}
.mvl-hint{margin-top:6px;font-size:12px;color:#b45309}
.mvl-err{margin-top:12px;display:flex;gap:8px;align-items:flex-start;border:1px solid #fecaca;background:#fef2f2;color:#b91c1c;border-radius:10px;padding:9px 11px;font-size:13px}
.mvl-err svg{flex:none;margin-top:1px}
.mvl-btn{position:relative;overflow:hidden;margin-top:clamp(14px,2.6vh,22px);width:100%;height:clamp(40px,5.6vh,46px);border:0;border-radius:10px;font:inherit;font-size:14.5px;font-weight:600;color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;background:linear-gradient(135deg,#1d4ed8,#2563eb 55%,#0ea5e9);background-size:140% 100%;transition:background-position .25s,transform .2s,box-shadow .2s;box-shadow:0 10px 22px -8px rgba(37,99,235,.7)}
.mvl-btn:hover:not(:disabled){background-position:100% 0;transform:translateY(-1px)}
.mvl-btn:focus-visible{outline:3px solid rgba(37,99,235,.45);outline-offset:2px}
.mvl-btn:disabled{cursor:not-allowed;opacity:.6}
.mvl-btn.ok{background:#059669;opacity:1;box-shadow:0 10px 22px -8px rgba(5,150,105,.7)}
.mvl-bar{position:absolute;left:0;bottom:0;height:3px;width:0;background:rgba(255,255,255,.7)}
.mvl-btn:disabled:not(.ok) .mvl-bar{animation:mvlBar 1.6s ease-in-out infinite}
@keyframes mvlBar{0%{width:0;left:0}50%{width:60%;left:20%}100%{width:0;left:100%}}
.mvl-btn-spin{width:15px;height:15px;border-radius:50%;border:2px solid rgba(255,255,255,.45);border-top-color:#fff;animation:mvlSpin .7s linear infinite}
.mvl-help{margin-top:12px;text-align:center;font-size:12.5px;color:#64748b}
.mvl-shake{animation:mvlShake .45s}
@keyframes mvlShake{20%{transform:translateX(-7px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}
.mvl-steps{position:relative;display:flex;list-style:none;width:100%;max-width:560px;animation:mvlUp .7s .2s both}
.mvl-steps:before{content:"";position:absolute;left:12.5%;right:12.5%;top:17px;height:2px;background:rgba(255,255,255,.18)}
.mvl-run{position:absolute;left:12.5%;top:17px;height:2px;background:linear-gradient(90deg,#22d3ee,#34d399);box-shadow:0 0 12px #22d3ee;animation:mvlRun 8s ease-in-out infinite}
@keyframes mvlRun{0%,10%{width:0;opacity:1}30%{width:25%}55%{width:50%}80%,92%{width:75%;opacity:1}100%{width:75%;opacity:0}}
.mvl-st{position:relative;z-index:1;flex:1;text-align:center;font-size:12px;font-weight:600;color:#cfe3ff}
.mvl-st i{display:flex;width:36px;height:36px;margin:0 auto 6px;border-radius:12px;align-items:center;justify-content:center;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.2);color:#bfe3ff;font-style:normal;animation-duration:8s;animation-iteration-count:infinite;animation-timing-function:ease-in-out}
.mvl-st em{display:block;font-style:normal;font-weight:400;font-size:11.5px;color:#9fc2ee;margin-top:1px}
@keyframes mvlNode1{0%,6%{background:rgba(255,255,255,.09);color:#bfe3ff;border-color:rgba(255,255,255,.2)}12%,96%{background:rgba(52,211,153,.2);color:#a7f3d0;border-color:rgba(52,211,153,.7)}100%{background:rgba(255,255,255,.09);color:#bfe3ff;border-color:rgba(255,255,255,.2)}}
@keyframes mvlNode2{0%,26%{background:rgba(255,255,255,.09);color:#bfe3ff;border-color:rgba(255,255,255,.2)}32%,96%{background:rgba(52,211,153,.2);color:#a7f3d0;border-color:rgba(52,211,153,.7)}100%{background:rgba(255,255,255,.09);color:#bfe3ff;border-color:rgba(255,255,255,.2)}}
@keyframes mvlNode3{0%,51%{background:rgba(255,255,255,.09);color:#bfe3ff;border-color:rgba(255,255,255,.2)}57%,96%{background:rgba(52,211,153,.2);color:#a7f3d0;border-color:rgba(52,211,153,.7)}100%{background:rgba(255,255,255,.09);color:#bfe3ff;border-color:rgba(255,255,255,.2)}}
@keyframes mvlNode4{0%,76%{background:rgba(255,255,255,.09);color:#bfe3ff;border-color:rgba(255,255,255,.2)}82%,96%{background:rgba(52,211,153,.2);color:#a7f3d0;border-color:rgba(52,211,153,.7)}100%{background:rgba(255,255,255,.09);color:#bfe3ff;border-color:rgba(255,255,255,.2)}}
.mvl-chip{position:fixed;z-index:1;transform:translate3d(calc(var(--mx) * var(--d,10) * 1px),calc(var(--my) * var(--d,10) * 1px),0);transition:transform .35s ease-out}
.mvl-chip-in{display:flex;align-items:center;gap:10px;padding:9px 14px 9px 10px;border-radius:12px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);font-size:12.5px;font-weight:600;color:#e6f2ff;white-space:nowrap;animation:mvlFloat 9s ease-in-out infinite}
.mvl-chip-ico{position:relative;width:24px;height:24px;flex:none}
.mvl-spinner,.mvl-tick{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;animation-duration:6.6s;animation-iteration-count:infinite}
.mvl-spinner{border:2px solid rgba(255,255,255,.3);border-top-color:#67e8f9;border-radius:50%;animation-name:mvlSpinOut}
.mvl-tick{border-radius:8px;background:rgba(52,211,153,.25);color:#6ee7b7;opacity:0;animation-name:mvlTickIn}
.mvl-chip-txt{display:grid}
.mvl-chip-a,.mvl-chip-b{grid-area:1/1;animation-duration:6.6s;animation-iteration-count:infinite}
.mvl-chip-a{animation-name:mvlTxtA}
.mvl-chip-b{opacity:0;animation-name:mvlTxtB}
@keyframes mvlSpinOut{0%{opacity:1;transform:rotate(0)}40%{opacity:1;transform:rotate(520deg)}46%,94%{opacity:0;transform:rotate(560deg)}100%{opacity:1;transform:rotate(0)}}
@keyframes mvlTickIn{0%,42%{opacity:0;transform:scale(.5)}52%,92%{opacity:1;transform:scale(1)}98%,100%{opacity:0;transform:scale(.5)}}
@keyframes mvlTxtA{0%,40%{opacity:1}46%,94%{opacity:0}100%{opacity:1}}
@keyframes mvlTxtB{0%,42%{opacity:0}52%,92%{opacity:1}98%,100%{opacity:0}}
@keyframes mvlFloat{50%{transform:translateY(-14px)}}
.mvl-c1{left:5%;top:24%;--d:14}.mvl-c2{left:8%;top:64%;--d:-10}.mvl-c3{right:5%;top:30%;--d:-14}.mvl-c4{right:7%;top:68%;--d:10}
.mvl-foot{position:fixed;bottom:clamp(6px,1.6vh,14px);left:0;right:0;text-align:center;font-size:11.5px;color:#8fb2e6;pointer-events:none}
@keyframes mvlUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes mvlSpin{to{transform:rotate(360deg)}}
@media (max-width:1020px){.mvl-chip{display:none}}
@media (max-height:700px){.mvl-promise,.mvl-st em{display:none}}
@media (max-height:600px){.mvl-steps{display:none}.mvl-head h1{font-size:20px}}
@media (max-width:560px){.mvl-promise{display:none}.mvl-brand small{display:none}.mvl-steps{max-width:100%}.mvl-st em{display:none}}
@media (prefers-reduced-motion:reduce){.mvl-root *,.mvl-root *:before{animation:none!important;transition:none!important}.mvl-card{transform:none!important}.mvl-promise span:first-child{opacity:1;transform:none}.mvl-st i{background:rgba(52,211,153,.2);color:#a7f3d0;border-color:rgba(52,211,153,.7)}.mvl-chip-a{opacity:0}.mvl-chip-b,.mvl-tick{opacity:1}.mvl-spinner{display:none}}
.mvl-back{position:fixed;top:clamp(14px,3vh,28px);right:clamp(14px,3vw,34px);z-index:3;color:#c7dcff;font-size:13px;font-weight:600;text-decoration:none}.mvl-back:hover{color:#fff}
.mvl-help a:focus-visible{outline:2px solid #2563eb}
`;

function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" role="img" aria-label="MEDVOXA">
      <rect width="48" height="48" rx="11" fill="#0f2d5e" />
      <path d="M10 36 L18 13 L24 28 L30 13 L38 36" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 36 L24 24 L30 36" stroke="#93c5fd" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
const ic = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
function IconCheck() { return <svg width="16" height="16" viewBox="0 0 24 24" {...ic}><path d="M20 6L9 17l-5-5" /></svg>; }
function IconMail() { return <svg width="16" height="16" viewBox="0 0 24 24" {...ic}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 7l10 7 10-7" /></svg>; }
function IconLock() { return <svg width="16" height="16" viewBox="0 0 24 24" {...ic}><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>; }
function IconEye() { return <svg width="17" height="17" viewBox="0 0 24 24" {...ic}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>; }
function IconEyeOff() { return <svg width="17" height="17" viewBox="0 0 24 24" {...ic}><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" /><path d="M1 1l22 22" /></svg>; }
function IconAlert() { return <svg width="16" height="16" viewBox="0 0 24 24" {...ic}><circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" /></svg>; }
