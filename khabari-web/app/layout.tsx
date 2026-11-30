import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "./components/LanguageProvider";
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
  title: {
    default: "Khabari | খাবারী - Daily Meals, Daily Care",
    template: "%s | Khabari",
  },
  description:
    "Enjoy affordable, freshly prepared daily meals with Khabari. Discover meal packages, flexible ordering and convenient food delivery in Dhaka.",
  applicationName: "Khabari",
  keywords: [
    "Khabari",
    "খাবারী",
    "Daily Meals",
    "Food Delivery",
    "Meal Subscription",
    "Dhaka Food",
  ],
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
      <body className="min-h-full">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}