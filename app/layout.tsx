import type { Metadata } from "next";
import type { ReactNode } from "react";
import DocsShell from "@/components/DocsShell";
import ThemeProvider from "@/components/ThemeProvider";
import "./globals.css";

const SITE = "https://docs.prosliai.xyz";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Prosli AI Documentation",
    template: "%s · Prosli AI Docs",
  },
  description: "How Prosli AI works: AI-led interviews, resume screening, skill scoring, and the API for automated recruitment and talent screening.",
  applicationName: "Prosli AI Docs",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    siteName: "Prosli AI Docs",
    url: SITE,
    title: "Prosli AI Documentation",
    description: "How Prosli AI works: AI-led interviews, resume screening, skill scoring, and the API.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@prosliai",
    creator: "@prosliai",
    title: "Prosli AI Documentation",
    description: "How Prosli AI works: AI-led interviews, resume screening, skill scoring, and the API.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans">
        <ThemeProvider>
          <DocsShell>{children}</DocsShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
