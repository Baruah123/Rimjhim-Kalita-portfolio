import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rimjhim Kalita — SEO Content Strategist, Writer & Storyteller",
  description:
    "Portfolio of Rimjhim Kalita, an experienced SEO Content Strategist & English Literature Graduate with 124M+ organic impressions and 10,000+ optimized content assets.",
  keywords: [
    "Rimjhim Kalita",
    "SEO Content Strategist",
    "SEO Writer",
    "Guwahati SEO",
    "Content Strategy Assam",
    "SPM IAS Academy SEO",
    "Educational Content Writer",
    "Storyteller",
  ],
  authors: [{ name: "Rimjhim Kalita" }],
  openGraph: {
    title: "Rimjhim Kalita — SEO Content Strategist & Storyteller",
    description:
      "Blending creative storytelling with data-driven SEO. Generated 124M+ organic impressions and 10,000+ content assets.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Rimjhim Kalita",
    jobTitle: "SEO Content Strategist & Content Writer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Guwahati",
      addressRegion: "Assam",
      addressCountry: "India",
    },
    email: "mailto:rimjhimkalita38@gmail.com",
    telephone: "+91 8473823094",
    alumniOf: "English Literature Graduate",
    knowsAbout: [
      "SEO Content Strategy",
      "Search Intent Mapping",
      "Topic Clustering",
      "Educational Content",
      "Storytelling",
      "EEAT Optimization",
    ],
  };

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakartaSans.variable} scroll-smooth antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground selection:bg-accent selection:text-accent-foreground">
        {children}
      </body>
    </html>
  );
}
