import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import {
  buildLocalBusinessJsonLd,
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
} from "@/lib/seo";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
// Only a few counters use it, so pages without them do not fetch it.
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", preload: false });
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.eabyggdetalj.se"),
  title: {
    default: "EA Bygg & Detalj | Byggföretag i Stockholm",
    template: "%s | EA Bygg & Detalj",
  },
  description:
    "EA Bygg & Detalj renoverar lägenheter och kök, anpassar kontor och bygger altaner i Storstockholm. Vi tar även ansvar för hela bygget som totalentreprenör.",
  applicationName: "EA Bygg & Detalj",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "EA Bygg",
  },
  icons: {
    icon: [
      { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1714" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="sv"
      data-scroll-behavior="smooth"
      className={`${geist.variable} ${geistMono.variable} ${display.variable}`}
    >
      <body className="font-sans antialiased">
        <JsonLd data={buildOrganizationJsonLd()} />
        <JsonLd data={buildWebSiteJsonLd()} />
        <JsonLd data={buildLocalBusinessJsonLd()} />
        <div data-scroll-sentinel aria-hidden className="absolute top-0 h-px w-full" />
        <a href="#innehall" className="fixed top-2 left-2 z-50 -translate-y-20 rounded-lg bg-white px-5 py-3 font-semibold text-ink shadow-lg focus:translate-y-[env(safe-area-inset-top)]">
          Hoppa till innehållet
        </a>
        <Header />
        <div id="innehall" tabIndex={-1} className="scroll-mt-[var(--header-height)] outline-none">{children}</div>
        <Footer />
        <ServiceWorkerRegister />
        <Analytics />
      </body>
    </html>
  );
}
