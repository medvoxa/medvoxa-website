// Fallback for URLs outside any locale (for example paths the middleware skips).
// In-locale 404s use app/[locale]/not-found.tsx with the full site layout.
export default function GlobalNotFound() {
  return (
    <html lang="en-US">
      <body style={{ fontFamily: "system-ui, sans-serif", display: "grid", placeItems: "center", minHeight: "100vh", margin: 0 }}>
        <div style={{ textAlign: "center" }}>
          <h1 style={{ fontSize: 24, margin: "0 0 8px" }}>404 · Page not found</h1>
          <a href="/">Back to MEDVOXA</a>
        </div>
      </body>
    </html>
  );
}
