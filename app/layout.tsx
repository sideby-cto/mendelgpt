import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MendelGPT — Sideby Studio",
  description:
    "A creative operating system where you can work with Mike's thinking — and talk to him directly.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
