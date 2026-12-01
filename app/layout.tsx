import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JAI MATA DI AUTO GARAGE | Motorcycle Care & Workshop",
  description: "Request motorcycle servicing, repairs and workshop support from JAI MATA DI AUTO GARAGE.",
  robots: { index: false, follow: false }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
