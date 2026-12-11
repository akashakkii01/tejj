import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Multiverse — A Dreamverse World",
  description: "A cinematic journey through dimensions, heroes, cosmic relics, and little discoveries.",
  applicationName: "Dreamverse: The Multiverse",
  themeColor: "#090817",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#090817",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
