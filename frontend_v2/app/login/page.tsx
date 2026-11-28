import type { Metadata } from "next";
import MockLogin from "@/components/login/MockLogin";

export const metadata: Metadata = {
  title: "Sign in",
  description: "MEDVOXA workspace sign-in preview.",
  alternates: { canonical: "https://www.medvoxa.com/login" },
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return <MockLogin />;
}
