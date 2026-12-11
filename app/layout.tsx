import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://tejj.vercel.app"),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  title: "The Strength Within — World 04 | Tejaswinni",
  description: "A cinematic Captain America-inspired tribute celebrating Tejaswinni’s courage, kindness, independence and inner strength.",
  applicationName: "Tejaswinni · World 04",
  openGraph: {
    title: "The Strength Within — World 04",
    description: "A personal Captain America-inspired tribute for Tejaswinni.",
    type: "website",
    url: "https://tejj.vercel.app",
    locale: "en_IN",
    siteName: "Tejaswinni · World 04",
  },
  twitter: {
    card: "summary",
    title: "The Strength Within — World 04",
    description: "A personal Captain America-inspired tribute for Tejaswinni.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#071321",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
