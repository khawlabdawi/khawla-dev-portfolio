import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import Assistant from "@/components/Assistant";
import PersonJsonLd from "@/components/PersonJsonLd";
import ScrollReset from "@/components/ScrollReset";

const SITE_URL = "https://khawla-dev.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Khawla Dev - Fullstack Software Engineer",
    template: "%s | Khawla Dev",
  },
  description:
    "Fullstack software engineer specializing in React, Next.js, PHP & Laravel. Available for freelance projects, graduation projects, and technical interviews.",
  authors: [{ name: "Khawla Badawi" }],
  openGraph: {
    title: "Khawla Dev - Fullstack Software Engineer",
    description: "React, Next.js, PHP & Laravel - freelance & graduation projects.",
    url: SITE_URL,
    siteName: "Khawla Dev",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#060608" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr">
      <body
        className="bg-ink-950 text-white antialiased"
        style={{
          fontFamily:
            '"Segoe UI", system-ui, -apple-system, Tahoma, Arial, sans-serif',
        }}
      >
        <LanguageProvider>
          <PersonJsonLd />
          <ScrollReset />
          {children}
          <Assistant />
        </LanguageProvider>
      </body>
    </html>
  );
}
