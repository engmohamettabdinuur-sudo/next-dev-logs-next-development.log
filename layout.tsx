import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mohamed Abdinuur Diirie | SOC Analyst",
  title: "Mohamed Abdinuur Diirie | Senior SOC Analyst",
  description:
    "Portfolio of Mohamed Abdinuur Diirie, a SOC analyst focused on threat detection and incident response.",
    "Portfolio of Mohamed Abdinuur Diirie, a senior SOC analyst focused on threat detection and incident response.",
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
