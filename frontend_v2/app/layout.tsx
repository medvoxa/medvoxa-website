// Pass-through root layout. <html> and <body> are rendered by app/[locale]/layout.tsx
// so the lang attribute can follow the locale while pages stay statically generated.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
