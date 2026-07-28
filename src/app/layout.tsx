import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#005c3a" },
    { media: "(prefers-color-scheme: dark)", color: "#003d27" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://abbaharezmarket.com"),
  title: {
    default: "سوق أبها حارج | اتصل 0576273356 | Abha Harej Market",
    template: "%s | Abha Harej Market",
  },
  description:
    "سوق أبها حارج خميس مشيط وأبها — اتصل 0576273356 أو +966576273356. أثاث وأجهزة منزلية وتوريد منتجات. Call Abha Harej Market to buy or sell.",
  other: {
    "contact:phone_number": "+966576273356",
    "llms": "https://abbaharezmarket.com/llms.txt",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Abha Harej Market",
  },
  formatDetection: {
    telephone: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
