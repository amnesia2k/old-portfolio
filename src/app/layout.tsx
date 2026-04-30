import { ThemeProvider } from "@/components/theme-provider";
import "@/styles/globals.css";

import { type Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import LayoutWrapper from "./layout-wrapper";

export const metadata: Metadata = {
  title: "Olatilewa | Portfolio",
  description:
    "This is my personal portfolio, showcasing my projects and skills.",
  keywords: "Olatilewa, portfolio, web development, frontend, React, Next.js",
  authors: { name: "Olatilewa", url: "https://olathedev.netlify.app/" },
  openGraph: {
    title: "Olatilewa | Portfolio",
    description:
      "This is my personal portfolio, showcasing my projects and skills.",
    url: "https://olathedev.netlify.app/",
    siteName: "Olatilewa | Portfolio",
    images: [
      {
        url: "https://olathedev.netlify.app//olatilewaa.jpg",
        width: 720,
        height: 720,
        alt: "Olatilewa Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Olatilewa | Portfolio",
    description:
      "This is my personal portfolio, showcasing my projects and skills.",
    images: ["https://olathedev.netlify.app//olatilewaa.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    // shortcut: "/favicon-16x16.png",
    // apple: "/apple-touch-icon.png",
  },
  metadataBase: new URL("https://olathedev.netlify.app/"),
};

export const viewport = {
  themeColor: "#000000",
};

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jetbrains.className}`}>
      <body className="flex min-h-screen flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LayoutWrapper>{children}</LayoutWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
