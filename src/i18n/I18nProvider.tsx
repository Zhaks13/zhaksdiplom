"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { dictionaries, Language } from "./dictionaries";

interface I18nContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: typeof dictionaries.RU;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguage] = useState<Language>("RU");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        // Получаем сохраненный язык при загрузке
        const savedLang = localStorage.getItem("app_language") as Language;
        if (savedLang && ["RU", "KK", "EN"].includes(savedLang)) {
            setLanguage(savedLang);
        }
        setMounted(true);
    }, []);

    const changeLanguage = (lang: Language) => {
        setLanguage(lang);
        localStorage.setItem("app_language", lang);
    };

    const value = {
        language,
        setLanguage: changeLanguage,
        t: dictionaries[language],
    };

    if (!mounted) {
        // Возвращаем дефолтный RU до гидратации во избежание мерцаний
        return (
            <I18nContext.Provider value={{ language: "RU", setLanguage: changeLanguage, t: dictionaries.RU }}>
                {children}
            </I18nContext.Provider>
        );
    }

    return (
        <I18nContext.Provider value={value}>
            {children}
        </I18nContext.Provider>
    );
}

export function useI18n() {
    const context = useContext(I18nContext);
    if (context === undefined) {
        throw new Error("useI18n must be used within an I18nProvider");
    }
    return context;
}
