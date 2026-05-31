import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MedBridge Korea — Your Gateway to Korea's $7.5B Medical Market",
  description:
    "Enter Korea's $7.5B medical market with the only physician-led consultancy. MFDS-compliant marketing, KOL network access, and Naver SEO.",
  openGraph: {
    title: "MedBridge Korea — Your Gateway to Korea's $7.5B Medical Market",
    description:
      "Enter Korea's $7.5B medical market with the only physician-led consultancy. MFDS-compliant marketing, KOL network access, and Naver SEO.",
    url: "https://medbridgekorea.com",
    siteName: "MedBridge Korea",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalOrganization",
  name: "MedBridge Korea",
  url: "https://medbridgekorea.com",
  description:
    "Physician-led medical market entry consulting and patient acquisition services for Korea",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Seoul",
    addressCountry: "KR",
  },
  founder: {
    "@type": "Physician",
    name: "Andy Hong",
    jobTitle: "Founder & Lead Consultant",
  },
  areaServed: [{ "@type": "Country", name: "South Korea" }],
  knowsAbout: [
    "Medical SEO",
    "Korea Medical Market Entry",
    "KOL Network Access",
    "Medical Tourism Marketing",
    "Naver SEO",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
