import type { Metadata } from "next";
import { Geist, Geist_Mono, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import CursorGlow from "@/components/CursorGlow";
import ScrollToTop from "@/components/ScrollToTop";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const display = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const siteUrl = "https://sps.molyn.top";
const logoUrl = "/sps-icon.png";
const fullLogo = "/sps-icon.png";

export const metadata: Metadata = {
  title: "SPS International | Warehousing Solutions & Material Handling",
  description:
    "Space Saver International (SPS) - Leading provider of racking systems, material handling equipment, forklift trucks, and industrial doors in Jordan and the Middle East since 2004.",
  keywords:
    "racking, warehouse, material handling, forklift, industrial doors, storage solutions, Jordan, SPS, STILL, HAULOTTE",
  authors: [{ name: "SPS International" }],
  creator: "SPS International",
  publisher: "SPS International",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "SPS International",
    title: "SPS International | Warehousing Solutions & Material Handling",
    description:
      "Space Saver International (SPS) - Warehouse total solution provider. Racking systems, forklift trucks, industrial doors, access platforms and more since 2004.",
    images: [
      {
        url: logoUrl,
        width: 500,
        height: 500,
        alt: "SPS International Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SPS International | Warehousing Solutions",
    description:
      "Warehouse total solution provider since 2004. Racking, forklifts, doors, platforms and more.",
    images: [logoUrl],
  },
  icons: {
    icon: logoUrl,
    shortcut: logoUrl,
    apple: logoUrl,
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${display.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href={logoUrl} type="image/png" />
        <link rel="apple-touch-icon" href={logoUrl} />
        <meta name="msapplication-TileImage" content={logoUrl} />
        <meta name="theme-color" content="#0a0f1c" />
      </head>
      <body className="min-h-full flex flex-col">
        <ScrollProgress />
        <CursorGlow />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
