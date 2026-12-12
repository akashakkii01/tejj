import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://tejj.vercel.app"),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  title: "The Strength I See in You — World 04 | Tejaswinni",
  description: "A cinematic personal universe celebrating Tejaswinni's strength, maturity, convictions, emotional honesty and individuality, inspired by a hero she loves.",
  applicationName: "Tejaswinni · World 04",
  openGraph: {
    title: "The Strength I See in You — World 04",
    description: "Inspired by a hero she admires. Created with respect and admiration for Tejaswinni.",
    type: "website",
    url: "https://tejj.vercel.app",
    locale: "en_IN",
    siteName: "Tejaswinni · World 04",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Strength I See in You — World 04",
    description: "A personal cinematic universe for Tejaswinni.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#07111c",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
