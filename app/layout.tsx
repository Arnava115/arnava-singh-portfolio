import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { siteContent } from "@/content";
import { getSiteUrl } from "@/lib/site-url";

const siteUrl = getSiteUrl();

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteContent.meta.title,
    template: `%s | ${siteContent.meta.name}`,
  },
  description: siteContent.meta.description,
  keywords: [
    "Arnava Singh",
    "fintech",
    "data analyst",
    "founder",
    "London",
    "strategy",
    "operations",
    "AI",
    "product",
  ],
  authors: [{ name: siteContent.meta.name }],
  creator: siteContent.meta.name,
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteUrl,
    title: siteContent.meta.title,
    description: siteContent.meta.description,
    siteName: siteContent.meta.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteContent.meta.title,
    description: siteContent.meta.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}
    >
      <body className="bg-black text-white antialiased font-sans">{children}</body>
    </html>
  );
}
