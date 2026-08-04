import type { Metadata } from "next";
import { Sora, Inter, JetBrains_Mono, Tajawal } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { LanguageProvider } from "@/context/LanguageContext";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

const tajawal = Tajawal({
  subsets: ["arabic"],
  variable: "--font-arabic",
  weight: ["400", "500", "700", "800"],
  display: "swap",
});

const siteUrl = "https://nexovra.net";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Nexovra — Building the Future with AI.",
    template: "%s | Nexovra",
  },
  description:
    "Nexovra is an applied AI studio building AI agents, automation systems, custom SaaS products, and modern websites for startups and growing businesses.",
  keywords: [
    "AI automation",
    "AI agents",
    "SaaS development",
    "AI website development",
    "business process automation",
    "Nexovra",
  ],
  authors: [{ name: "Nexovra" }],
  openGraph: {
    title: "Nexovra — Building the Future with AI.",
    description:
      "AI agents, automation, custom SaaS, and modern websites — engineered for startups and growing businesses.",
    url: siteUrl,
    siteName: "Nexovra",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nexovra — Building the Future with AI.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexovra — Building the Future with AI.",
    description:
      "AI agents, automation, custom SaaS, and modern websites — engineered for startups and growing businesses.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${sora.variable} ${inter.variable} ${jetbrainsMono.variable} ${tajawal.variable}`}
    >
      <body className="font-body bg-base text-ink antialiased">
        <LanguageProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand-gradient focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
