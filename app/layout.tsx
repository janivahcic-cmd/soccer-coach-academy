import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { IME_STRANI } from "@/lib/sistem";
import { NavbarSkripte } from "./components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: IME_STRANI,
  description: "Razvojni sistem NK Ljubljana U-15 – trener Jani Vahčič",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sl"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>{children}<NavbarSkripte /></body>
    </html>
  );
}