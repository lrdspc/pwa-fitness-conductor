import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PWA Personal Trainer",
  description: "Raw. Bold. Results.",
  manifest: "/manifest.json",
};

export const viewport = {
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
