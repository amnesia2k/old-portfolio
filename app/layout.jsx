import { Bricolage_Grotesque, Inconsolata } from "next/font/google";
import "./globals.css";
import SideMenu from "@/components/common/SideMenu";
import { ThemeProvider } from "@/components/theme-provider";
import Toggles from "@/components/Toggles";
import { Toaster } from "sonner";
import TopBar from "@/components/common/TopBar";
import SocialsButton from "@/components/social-button";
import Footer from "@/components/common/Footer";

const hostGrotesk = Bricolage_Grotesque({
  weight: "400",
  subsets: ["latin"],
});

// const hostGrotesk = Inconsolata({
//   weight: "400",
//   subsets: ["latin"],
// });

export const metadata = {
  title: "Olatilewa | Portfolio",
  description:
    "This is my personal portfolio, showcasing my projects and skills.",
  keywords: [
    "Olatilewa",
    "portfolio",
    "web development",
    "frontend",
    "React",
    "Next.js",
  ],
  author: "Olatilewa",
  openGraph: {
    title: "Olatilewa | Portfolio",
    description:
      "This is my personal portfolio, showcasing my projects and skills.",
    images: "/app/favicon.ico",
  },
  twitter: {
    card: "summary_large_image",
    title: "Olatilewa | Portfolio",
    description:
      "This is my personal portfolio, showcasing my projects and skills.",
    images: "/app/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Olatilewa Olatoye",
            url: "https://olatilewa.dev",
            jobTitle: "Web Developer",
            description:
              "This is my personal portfolio, showcasing my projects and skills.",
            image: "https://olatilewa.dev/app/favicon.ico",
          })}
        </script>
      </head>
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

            <div className="grow pl-[90px]">{children}</div>

            <div className="pr-[60px]">
              <Toggles />
            </div>
          </main>

          {/* Phone/Tablet layout */}
          <main className="xl:hidden">
            <div>
              <TopBar />
            </div>

            <div className="flex items-center justify-center">{children}</div>

            <div className="absolute -bottom-10 -right-10 z-50">
              <SocialsButton />
            </div>

            <div>
              <Footer />
            </div>
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
