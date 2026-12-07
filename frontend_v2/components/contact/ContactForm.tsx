"use client";

import { useState, useRef } from "react";
import { useTranslations } from "next-intl";

type Status = "idle" | "sending" | "success" | "error";

const SUBJECT_VALUES = [
  "Request a Platform Demo",
  "Discuss Managed RCM Services",
  "Get a Custom Pricing Quote",
  "A/R Recovery Inquiry",
  "Technical / Integration Question",
  "Partnership or Referral",
  "Other",
];

export default function ContactForm() {
  const t = useTranslations("forms.contact");
  const subjectLabels = t.raw("subjects") as string[];
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const formRef = useRef<HTMLFormElement>(null);

  function validate(data: FormData) {
    const errs: Record<string, string> = {};
    const name    = String(data.get("name") || "").trim();
    const email   = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name)    errs.name    = t("errName");
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = t("errEmail");
    if (!subject) errs.subject = t("errSubject");
    if (!message || message.length < 20) errs.message = t("errMessage");

    return errs;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const data = new FormData(form);
    const errs = validate(data);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});

    // Fingerprint
    const fp = `${navigator.userAgent}|${screen.width}x${screen.height}|${Intl.DateTimeFormat().resolvedOptions().timeZone}`;
    data.set("fingerprint", fp);

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", body: data });
      const json = await res.json();
      if (json.status === "success") {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const inputStyle = (field: string): React.CSSProperties => ({
    width: "100%",
    padding: "8px 11px",
    border: `1.5px solid ${errors[field] ? "var(--red)" : "var(--border)"}`,
    borderRadius: "var(--radius-md)",
    fontSize: 13,
    fontFamily: "var(--font-body)",
    color: "var(--ink)",
    background: "#fff",
    outline: "none",
    transition: "border-color 0.2s",
  });

  if (status === "success") {
    return (
      <div style={{
        background: "var(--green-light)",
        border: "1px solid #bbf7d0",
        borderRadius: "var(--radius-lg)",
        padding: "40px 32px",
        textAlign: "center",
      }}>
        <div style={{ fontSize: 32, marginBottom: 16 }}>✓</div>
        <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, color: "var(--ink)", marginBottom: 10, fontWeight: 600 }}>
          {t("okTitle")}
        </h3>
        <p style={{ fontSize: 14, color: "var(--ink-light)", lineHeight: 1.7 }}>
          {t("okText")}
        </p>
        <button
          onClick={() => setStatus("idle")}
          style={{
            marginTop: 20, background: "none", border: "1px solid var(--border-mid)",
            borderRadius: "var(--radius-md)", padding: "9px 20px",
            fontSize: 13, fontWeight: 500, color: "var(--ink-mid)", cursor: "pointer",
          }}
        >
          {t("again")}
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      style={{
        background: "#fff",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        padding: "22px 24px",
        boxShadow: "var(--shadow-sm)",
      }}
      noValidate
    >
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: 19, fontWeight: 600, color: "var(--ink)", marginBottom: 4, letterSpacing: "-0.3px" }}>
        {t("title")}
      </h2>
      <p style={{ fontSize: 13, color: "var(--ink-muted)", marginBottom: 14 }}>
        {t("respond")}
      </p>

      {/* Honeypot */}
      <input type="text" name="extra_field" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

      {/* Name + Email row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 10 }} className="form-row">
        <div>
          <label className="form-label">{t("name")}</label>
          <input
            name="name"
            type="text"
            placeholder={t("namePh")}
            style={inputStyle("name")}
            onFocus={(e) => { e.target.style.borderColor = "var(--ink-mid)"; e.target.style.boxShadow = "0 0 0 3px rgba(26,23,20,0.06)"; }}
            onBlur={(e) => { e.target.style.borderColor = errors.name ? "var(--red)" : "var(--border)"; e.target.style.boxShadow = "none"; }}
          />
          {errors.name && <p style={{ fontSize: 12, color: "var(--red)", marginTop: 4 }}>{errors.name}</p>}
        </div>
        <div>
          <label className="form-label">{t("email")}</label>
          <input
            name="email"
            type="email"
            placeholder={t("emailPh")}
            style={inputStyle("email")}
            onFocus={(e) => { e.target.style.borderColor = "var(--ink-mid)"; e.target.style.boxShadow = "0 0 0 3px rgba(26,23,20,0.06)"; }}
            onBlur={(e) => { e.target.style.borderColor = errors.email ? "var(--red)" : "var(--border)"; e.target.style.boxShadow = "none"; }}
          />
          {errors.email && <p style={{ fontSize: 12, color: "var(--red)", marginTop: 4 }}>{errors.email}</p>}
        </div>
      </div>

      {/* Practice name */}
      <div style={{ marginBottom: 10 }}>
        <label className="form-label">{t("practice")}</label>
        <input
          name="practice"
          type="text"
          placeholder={t("practicePh")}
          style={{ ...inputStyle("practice"), border: "1.5px solid var(--border)" }}
          onFocus={(e) => { e.target.style.borderColor = "var(--ink-mid)"; e.target.style.boxShadow = "0 0 0 3px rgba(26,23,20,0.06)"; }}
          onBlur={(e) => { e.target.style.borderColor = "var(--border)"; e.target.style.boxShadow = "none"; }}
        />
      </div>

      {/* Subject */}
      <div style={{ marginBottom: 10 }}>
        <label className="form-label">{t("inquiry")}</label>
        <select
          name="subject"
          aria-label={t("inquiry")}
          style={{ ...inputStyle("subject"), cursor: "pointer" }}
          defaultValue=""
        >
          <option value="" disabled>{t("selectPh")}</option>
          {SUBJECT_VALUES.map((v, i) => (
            <option key={v} value={v}>{subjectLabels[i] ?? v}</option>
          ))}
        </select>
        {errors.subject && <p style={{ fontSize: 12, color: "var(--red)", marginTop: 4 }}>{errors.subject}</p>}
      </div>

      {/* Message */}
      <div style={{ marginBottom: 14 }}>
        <label className="form-label">{t("message")}</label>
        <textarea
          name="message"
          rows={5}
          placeholder={t("messagePh")}
          style={{ ...inputStyle("message"), resize: "vertical", lineHeight: 1.6 }}
          onFocus={(e) => { e.target.style.borderColor = "var(--ink-mid)"; e.target.style.boxShadow = "0 0 0 3px rgba(26,23,20,0.06)"; }}
          onBlur={(e) => { e.target.style.borderColor = errors.message ? "var(--red)" : "var(--border)"; e.target.style.boxShadow = "none"; }}
        />
        {errors.message && <p style={{ fontSize: 12, color: "var(--red)", marginTop: 4 }}>{errors.message}</p>}
      </div>

      {status === "error" && (
        <div style={{
          background: "#fef2f2", border: "1px solid #fecaca",
          borderRadius: "var(--radius-md)", padding: "12px 16px",
          fontSize: 13, color: "#991b1b", marginBottom: 16,
        }}>
          {t("errSend")}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        style={{
          width: "100%",
          padding: "10px 20px",
          background: status === "sending" ? "var(--ink-light)" : "var(--red)",
          color: "#fff",
          border: "none",
          borderRadius: "var(--radius-md)",
          fontSize: 14,
          fontWeight: 600,
          fontFamily: "var(--font-body)",
          cursor: status === "sending" ? "not-allowed" : "pointer",
          transition: "background 0.2s",
        }}
      >
        {status === "sending" ? t("sending") : t("send")}
      </button>

      <p style={{ fontSize: 12, color: "var(--ink-muted)", textAlign: "center", marginTop: 14 }}>
        {t("privacy")}
      </p>

      <style>{`
        @media (max-width: 480px) {
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </form>
  );
}
