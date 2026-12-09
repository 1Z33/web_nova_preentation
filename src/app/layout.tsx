import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Web Nova — Votre boutique, sans frontières",
    template: "%s | Web Nova"
  },
  description:
    "Web Nova conçoit des expériences e-commerce premium pour les marques et boutiques qui veulent développer leur présence en ligne.",
  applicationName: "Web Nova"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
