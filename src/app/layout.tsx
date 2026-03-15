import type { Metadata } from "next";
import { Roboto, JetBrains_Mono } from "next/font/google";
import ScrollToTop from "@/components/ScrollToTop";
import SmoothScroll from "@/components/SmoothScroll";
import { ThemeProvider } from "@/components/ThemeProvider";
import { I18nProvider } from "@/i18n/I18nProvider";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "700"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "700"],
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
        className={`${jetbrainsMono.variable} ${roboto.variable} font-sans antialiased bg-background text-foreground min-h-screen transition-colors duration-500`}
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
