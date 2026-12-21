// app/layout.tsx

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://uxelbi.org"),
  title: {
    default: "UX Elbi (UX Los Baños)",
    template: "%s | UX Elbi",
  },
  description:
    "A User Experience (UX) community and socio-civic organization based in Los Baños, Laguna.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://uxelbi.org",
    siteName: "UX Elbi",
    title: "UX Elbi (UX Los Baños)",
    description:
      "A User Experience (UX) community and socio-civic organization based in Los Baños, Laguna.",
  },
  twitter: {
    card: "summary",
    title: "UX Elbi (UX Los Baños)",
    description:
      "A User Experience (UX) community and socio-civic organization based in Los Baños, Laguna.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
