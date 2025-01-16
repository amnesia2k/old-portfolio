import {
  Encode_Sans_Condensed,
  Host_Grotesk,
  Jersey_15,
  Jersey_25,
  Jersey_25_Charted,
  Kanit,
  Noto_Sans_Hatran,
  Nunito,
  Oswald,
  Space_Grotesk,
  Space_Mono,
} from "next/font/google";
import "./globals.css";
import SideMenu from "@/components/common/SideMenu";
import { ThemeProvider } from "@/components/theme-provider";
import Toggles from "@/components/Toggles";
import { Toaster } from "sonner";
import TopBar from "@/components/common/TopBar";
import SocialsButton from "@/components/social-button";

const hostGrotesk = Kanit({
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
      <body className={`${hostGrotesk.className} antialiased`}>
        <Toaster richColors position="top-right" />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <main className="hidden xl:flex items-center justify-center">
            <div>
              <SideMenu />
            </div>

            <div className="flex-grow pl-[90px]">{children}</div>

            <div className="pr-[60px]">
              <Toggles />
            </div>
          </main>

          {/* Phone/Tablet layout */}
          <main className="xl:hidden">
            <div>
              <TopBar />
            </div>

            <div className="min-h-screen flex items-center justify-center">
              {children}
            </div>

            <div className="absolute -bottom-10 -right-10 z-50">
              <SocialsButton />
            </div>

            <footer className="text-center text-[14px] md:text-lg py-3 px-1 border-t">
              &copy;{new Date().getFullYear()} Ola_the_Dev. Designed by{" "}
              <a
                href="https://www.behance.net/olatunjisaac-j"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold"
              >
                @JolaOluwa
              </a>
            </footer>
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
