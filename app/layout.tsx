import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JAI MATA DI AUTO GARAGE",
  description: "AI-powered motorcycle garage management for owners, mechanics and customers."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
