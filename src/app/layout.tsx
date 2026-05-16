import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PWA Personal Trainer',
  description: 'Bruto. Ousado. Resultados.',
  manifest: '/manifest.json',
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
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#000000" />
      </head>
      <body>{children}</body>
    </html>
  );
}
