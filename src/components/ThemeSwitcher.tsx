"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun, TreePine } from "lucide-react";

export default function ThemeSwitcher() {
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme } = useTheme();

    useEffect(() => {
        setMounted(true);
    }, []);

    // Prevent hydration mismatch by returning a placeholder until mounted
    if (!mounted) {
        return <button className="w-10 h-10 flex items-center justify-center rounded-full bg-transparent border border-transparent"></button>;
    }

    const currentTheme = theme === 'system' ? 'dark' : theme;

    const cycleTheme = () => {
        if (currentTheme === 'dark') {
            setTheme('light');
        } else if (currentTheme === 'light') {
            setTheme('brand');
        } else {
            setTheme('dark');
        }
    };

    const getTitle = () => {
        switch (currentTheme) {
            case 'dark': return 'Светлая тема';
            case 'light': return 'Фирменная тема';
            case 'brand': return 'Тёмная тема';
            default: return 'Сменить тему';
        }
    };

    const getIcon = () => {
        switch (currentTheme) {
            case 'dark': return <Sun className="w-5 h-5" />;
            case 'light': return <TreePine className="w-5 h-5" />;
            case 'brand': return <Moon className="w-5 h-5" />;
            default: return <Sun className="w-5 h-5" />;
        }
    };

    return (
        <button
            onClick={cycleTheme}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-secondary hover:opacity-80 transition-all duration-300 text-primary border border-border"
            title={getTitle()}
        >
            {getIcon()}
        </button>
    );
}
