import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AuthKitProvider } from "@workos-inc/authkit-nextjs/components";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "RapidSec Technologies — Managed IT & Security",
  description:
    "RapidSec Technologies delivers managed IT and 24/7 cybersecurity for growing businesses. Detect, respond, comply — at speed.",
  metadataBase: new URL("https://rapidsec.example"),
  openGraph: {
    title: "RapidSec Technologies",
    description: "Managed IT & 24/7 cybersecurity for growing businesses.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <AuthKitProvider>{children}</AuthKitProvider>
      </body>
    </html>
  );
}
