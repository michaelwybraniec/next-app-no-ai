import type { Metadata } from "next";
import type { ReactNode } from "react";
import { JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";
import PageLayout from "@/components/PageLayout";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Zendecoder",
    template: "%s | Zendecoder",
  },
  description: "Zendecoder - Decoding Technology Architecture and Dependencies. Modern web development with Next.js and React.",
  keywords: ["Next.js", "React", "Web Development"],
  authors: [{ name: "Michael" }],
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
  openGraph: {
    title: "Zendecoder",
    description: "Decoding Technology Architecture and Dependencies",
    url: "https://zendecoder.com",
    siteName: "Zendecoder",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Zendecoder",
    description: "Decoding Technology Architecture and Dependencies",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <PageLayout>{children}</PageLayout>
      </body>
    </html>
  );
}
