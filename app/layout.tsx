import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MobileCtaBar } from "@/components/MobileCtaBar";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import {
  buildLocalBusinessJsonLd,
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
} from "@/lib/seo";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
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
    "EA Bygg & Detalj AB hjälper privatpersoner och företag med renovering, ombyggnad och totalentreprenad i hela Storstockholm.",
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
        <Header />
        {children}
        <Footer />
        <MobileCtaBar />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
