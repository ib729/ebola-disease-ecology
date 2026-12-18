import type { Metadata } from "next";
import localFont from "next/font/local";
import { SmoothScroll } from "@/components/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";

const geistSerif = localFont({
  src: "../public/assets/fonts/GeistSerif-Regular.woff2",
  display: "swap",
  fallback: ["Georgia", "serif"],
  variable: "--font-geist-serif",
});

export const metadata: Metadata = {
  title: "Ebola Disease Ecology",
  icons: {
    icon: [
      { url: "/assets/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/assets/favicon.png", type: "image/png", sizes: "64x64" },
    ],
    apple: [{ url: "/assets/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geistSerif.variable}>
      <body className="m-0">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
