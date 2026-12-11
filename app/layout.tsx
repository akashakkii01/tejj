import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Strength Within — World 04",
  description: "A Marvel-inspired tribute to Tejaswinni, a cinematic Captain America-inspired tribute celebrating Tejaswinni’s courage, kindness, independence and inner strength.",
  applicationName: "Tejaswinni · World 04",
  themeColor: "#071321",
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
