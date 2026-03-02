"use client";

import Link from "next/link";
import ThemeSwitcher from "./ThemeSwitcher";
import LanguageSwitcher from "./LanguageSwitcher";
import { useI18n } from "@/i18n/I18nProvider";

export default function Header() {
    const { t } = useI18n();
    return (
        <header className="fixed top-0 left-0 w-full z-50 border-b border-foreground/10 bg-background/70 backdrop-blur-md transition-all duration-300">
            <div className="max-w-6xl mx-auto px-6 h-20 flex justify-between items-center">

                {/* Левая часть (Логотип и тех-данные) */}
                <Link href="/" className="flex items-center gap-4 hover:opacity-80 transition-opacity group">
                    <svg
                        className="w-10 h-10 text-primary transition-colors duration-500"
                        viewBox="0 0 100 100"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="8" />
                        <path d="M50 33C60 33 66 39 65 50C64 61 58 66 50 65C42 64 34 58 35 50C36 42 40 33 50 33Z" stroke="currentColor" strokeWidth="2" />
                        <path d="M50 44C54 44 56 46 56 50C56 54 54 56 50 56C46 56 44 54 44 50C44 46 46 44 50 44Z" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                    <div className="flex flex-col">
                        <div className="text-xl md:text-2xl font-black tracking-wide text-foreground uppercase leading-none">
                            {t.header.brand}
                        </div>
                        <div className="font-mono text-[10px] text-stone-500 tracking-widest uppercase mt-1">
                            {t.header.subtitle}
                        </div>
                    </div>
                </Link>

                {/* Навигация (Центр - скрыта на мобилках) */}
                <nav className="hidden lg:block absolute left-1/2 -translate-x-1/2">
                    <ul className="flex items-center gap-10">
                        <li>
                            <Link href="/" className="text-xs font-semibold tracking-[0.2em] uppercase text-foreground/80 hover:text-primary transition-colors">
                                {t.header.nav.flagships}
                            </Link>
                        </li>
                        <li>
                            <Link href="/custom" className="text-xs font-semibold tracking-[0.2em] uppercase text-stone-400 hover:text-foreground transition-colors">
                                {t.header.nav.custom}
                            </Link>
                        </li>
                        <li>
                            <Link href="#philosophy" className="text-xs font-semibold tracking-[0.2em] uppercase text-foreground/80 hover:text-primary transition-colors">
                                {t.header.nav.philosophy}
                            </Link>
                        </li>
                        <li>
                            <Link href="#contacts" className="text-xs font-semibold tracking-[0.2em] uppercase text-foreground/80 hover:text-primary transition-colors">
                                {t.header.nav.contacts}
                            </Link>
                        </li>
                    </ul>
                </nav>

                {/* Правая часть (CTA, Языковые настройки и Тема) */}
                <div className="flex items-center gap-3 md:gap-4">
                    <Link
                        href="#products"
                        className="hidden md:inline-flex border border-primary text-primary px-4 py-1.5 text-xs font-mono tracking-widest hover:bg-primary hover:text-background transition-all duration-300"
                    >
                        {t.header.cta}
                    </Link>
                    <LanguageSwitcher />
                    <ThemeSwitcher />
                </div>

            </div>
        </header>
    );
}
