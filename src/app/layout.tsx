import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const clarity = localFont({
  src: [
    {
      path: "../fonts/clarity-city/ClarityCity-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../fonts/clarity-city/ClarityCity-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/clarity-city/ClarityCity-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/clarity-city/ClarityCity-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../fonts/clarity-city/ClarityCity-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-clarity",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  metadataBase: new URL("https://pgllandscaping.ca"),
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/favicon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: site.name,
    description: site.description,
    type: "website",
    url: "https://pgllandscaping.ca",
    images: ["/brand/og-card.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full ${display.variable} ${clarity.variable}`}>
      <body className="flex min-h-full flex-col font-sans antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
