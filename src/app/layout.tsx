import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ECHOPOWERGY WLL — Contracting, Manpower & Hospitality Services | Doha, Qatar",
  description:
    "ECHOPOWERGY Trading, Contracting & Hospitality Services WLL provides reliable civil construction, mechanical systems, interior fit-out, and skilled manpower supply across Qatar.",
  keywords: [
    "ECHOPOWERGY",
    "Qatar manpower supply",
    "Doha contracting company",
    "hospitality staffing Qatar",
    "civil construction Doha",
    "MEP contractors Qatar",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#C8A15A]/30 selection:text-[#052319]">
        {children}
      </body>
    </html>
  );
}
