import "./globals.css";
import { Space_Grotesk } from "next/font/google";
import { Toaster } from "sonner";
import Providers from "./providers";

const spaceGrotesk = Space_Grotesk({
  weight: "400",
  subsets: ["latin"],
});

export const metadata = {
  title: "Olatilewa | Portfolio",
  description:
    "This is my personal portfolio, showcasing my projects and skills.",
  keywords: "Olatilewa, portfolio, web development, frontend, React, Next.js",
  author: "Olatilewa",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${spaceGrotesk.className} antialiased`}>
        <Providers>
          <Toaster richColors position="top-right" />
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  );
}
