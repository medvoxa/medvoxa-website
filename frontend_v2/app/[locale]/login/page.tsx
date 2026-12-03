import type { Metadata } from "next";
import MockLogin from "@/components/login/MockLogin";
import { pageMeta } from "@/i18n/page-meta";

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const meta = await pageMeta(params.locale, "/login", "login");
  return { ...meta, robots: { index: false, follow: false } };
}

export default function LoginPage() {
  return <MockLogin />;
}
