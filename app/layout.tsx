import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JAI MATA DI AUTO GARAGE | Motorcycle Care",
  description: "Motorcycle servicing and a smarter workshop experience from JAI MATA DI AUTO GARAGE.",
  applicationName: "JAI MATA DI AUTO GARAGE",
  themeColor: "#080a0d",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
