import { notFound } from "next/navigation";

// Used by routes that exist in English only (legal pages pending review, login preview).
// A Spanish URL such as /es/privacy returns 404 instead of showing English under /es.
export default function EnglishOnlyLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (params.locale !== "en") notFound();
  return children;
}
