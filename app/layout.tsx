import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Her Power, Her Universe — World 04",
  description: "A Marvel-inspired tribute to Tejaswinni, celebrating her strength, grace, wisdom and the hero she admires.",
  applicationName: "Tejaswinni · World 04",
  themeColor: "#082526",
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
