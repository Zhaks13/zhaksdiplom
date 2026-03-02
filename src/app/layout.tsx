import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import ScrollToTop from "@/components/ScrollToTop";
import SmoothScroll from "@/components/SmoothScroll";
import { ThemeProvider } from "@/components/ThemeProvider";
import { I18nProvider } from "@/i18n/I18nProvider";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "cyrillic"],
  weight: ["700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "600"],
});

export const metadata: Metadata = {
  title: "Столярный Двор - Мастерская мебели",
  description: "Дипломный проект: веб-приложение для столярной мастерской «Столярный Двор».",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body
        className={`${cormorant.variable} ${manrope.variable} font-sans antialiased bg-background text-foreground min-h-screen transition-colors duration-500`}
      >
        <I18nProvider>
          <ThemeProvider>
            <SmoothScroll>
              {children}
              <ScrollToTop />
            </SmoothScroll>
          </ThemeProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
