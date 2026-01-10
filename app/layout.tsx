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
    default: "Zencoder",
    template: "%s | Zencoder",
  },
  description: "Welcome to Zencoder - Modern web development",
  keywords: ["Next.js", "React", "Web Development"],
  authors: [{ name: "Michael" }],
  openGraph: {
    title: "Zencoder",
    description: "Welcome to Zencoder",
    url: "https://zencoder.com",
    siteName: "Zencoder",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Zencoder",
    description: "Welcome to Zencoder",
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
      >
        <PageLayout>{children}</PageLayout>
      </body>
    </html>
  );
}
