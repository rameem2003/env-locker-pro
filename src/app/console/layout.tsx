import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Noto_Sans,
  Playfair_Display,
} from "next/font/google";
import "../globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "sonner";

const playfairDisplayHeading = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
});

const notoSans = Noto_Sans({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ENV Locker",
  description:
    "A secure and collaborative environment variable management tool for developers.",
  keywords: [
    "environment variables",
    "secure storage",
    "collaboration",
    "developer tools",
    "team management",
    "project management",
    "cloud storage",
    "data security",
    "privacy",
    "encryption",
    "tool for developers",
    "devops",
    "software development",
    "cloud computing",
    "API management",
    "configuration management",
    "version control",
    "continuous integration",
    "continuous deployment",
    "CI/CD",
    "DevSecOps",
  ],

  openGraph: {
    title: "ENV Locker",
    description:
      "A secure and collaborative environment variable management tool for developers.",
    url: "https://envlocker.vercel.app",
    siteName: "ENV Locker",
    images: [
      {
        url: "/banner.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "ENV Locker",
    description:
      "A secure and collaborative environment variable management tool for developers.",
    images: ["/banner.png"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        notoSans.variable,
        playfairDisplayHeading.variable,
      )}
    >
      <body className="min-h-full flex flex-col dark">{children}</body>
      <Toaster richColors theme="system" position="bottom-right" />
    </html>
  );
}
