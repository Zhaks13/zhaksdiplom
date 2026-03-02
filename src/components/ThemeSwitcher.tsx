"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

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

    const toggleTheme = () => {
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        console.log('Current theme:', currentTheme, '-> Switching to:', newTheme);
        setTheme(newTheme);
    };

    return (
        <button
            onClick={toggleTheme}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-secondary hover:opacity-80 transition-all duration-300 text-primary border border-border"
            title={currentTheme === 'dark' ? 'Включить светлую тему' : 'Включить темную тему'}
        >
            {currentTheme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
    );
}
