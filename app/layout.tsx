import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import PageLayout from "@/components/PageLayout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <PageLayout>{children}</PageLayout>
      </body>
    </html>
  );
}
