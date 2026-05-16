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

/**
 * The root layout component for the application.
 * @param {Readonly<{children: React.ReactNode}>} props The component props.
 * @return {JSX.Element} The rendered layout.
 */
export function RootLayout({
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

export default RootLayout;
