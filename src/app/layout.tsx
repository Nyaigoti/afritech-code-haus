import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Afritech Code Haus | Innovate. Build. Transform.",
    template: "%s | Afritech Code Haus"
  },
  description: "Afritech Code Haus delivers software and embedded systems solutions while empowering young innovators to solve real-world challenges.",
  openGraph: {
    title: "Afritech Code Haus | Innovate. Build. Transform.",
    description: "Afritech Code Haus delivers software and embedded systems solutions while empowering young innovators to solve real-world challenges.",
    url: 'https://afritechcode.haus',
    siteName: 'Afritech Code Haus',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Afritech Code Haus OpenGraph Image',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Afritech Code Haus',
    description: 'Afritech Code Haus delivers software and embedded systems solutions while empowering young innovators.',
    images: ['/images/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`} data-scroll-behavior="smooth">
      <body>
        {children}
      </body>
      <GoogleAnalytics gaId="G-AFRITECH01" />
    </html>
  );
}
