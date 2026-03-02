"use client";

import { useState, useRef, useEffect } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { Language } from "@/i18n/dictionaries";

const languages = [
    { code: "RU", name: "Русский" },
    { code: "KK", name: "Қазақша" },
    { code: "EN", name: "English" },
];

export default function LanguageSwitcher() {
    const [isOpen, setIsOpen] = useState(false);
    const { language, setLanguage } = useI18n();
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Закрытие при клике вне компонента
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="h-10 px-4 flex items-center gap-2 rounded-full bg-secondary hover:opacity-80 transition-all duration-300 text-foreground border border-border font-mono text-xs tracking-widest"
                title="Выбрать язык"
            >
                {language}
                <svg
                    className={`w-3 h-3 text-primary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {/* Выпадающее меню */}
            <div
                className={`absolute top-full right-0 mt-3 w-32 py-2 bg-background/95 border border-border rounded-xl shadow-2xl backdrop-blur-xl transition-all duration-300 origin-top
                ${isOpen ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'}`}
            >
                {languages.map((lang) => (
                    <button
                        key={lang.code}
                        onClick={() => {
                            setLanguage(lang.code as Language);
                            setIsOpen(false);
                        }}
                        className={`w-full text-left flex items-center justify-between px-4 py-2.5 text-xs font-mono tracking-widest uppercase hover:bg-secondary transition-colors
                            ${language === lang.code ? 'text-primary font-bold bg-secondary/50' : 'text-foreground/80'}`}
                    >
                        <span>{lang.code}</span>
                        <span className="text-[9px] tracking-normal text-stone-500 font-sans normal-case">
                            {lang.name}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
}
