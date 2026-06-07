import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-clash",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EuroChat — Privacy-first Messenger & Community Platform",
  description:
    "End-to-end encrypted messaging, community management, and integrated payments. Built in the EU, for the EU. You are not the product.",
  keywords: [
    "messenger",
    "privacy",
    "E2E encryption",
    "community",
    "GDPR",
    "EU",
    "nonprofit",
    "clubs",
    "payments",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${jakarta.variable}`}>
        {children}
      </body>
    </html>
  );
}
