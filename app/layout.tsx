import type { Metadata } from "next";
import { Inter, Electrolize } from "next/font/google";
import { Providers } from "./providers";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";
import "dotenv/config";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const electrolize = Electrolize({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-electrolize",
});

export const metadata: Metadata = {
  icons: {
    icon: "/logo.jpeg",
    shortcut: "/logo.jpeg",
    apple: "/logo.jpeg",
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "NEW OPTION TECH",
  description:
    "NEW OPTION TECH — Smartphones and mobile accessories at great prices. Visit our store in TCB Building, Nyarugenge, Kigali.",
  keywords: ["shop", "business"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${inter.variable} ${electrolize.variable} font-sans`}>
        <Providers>{children}</Providers>
        <Toaster />
      </body>
    </html>
  );
}
