import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Multiverse — A Little World for Tejaswinni",
  description: "A little universe of stories, discoveries and thoughtful moments, made with care for Tejaswinni.",
  applicationName: "A Universe Called Tejaswinni · World 04",
  themeColor: "#fff8f3",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fff8f3",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
