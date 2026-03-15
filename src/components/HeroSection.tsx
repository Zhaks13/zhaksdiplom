"use client";

import { motion, Variants } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";

export default function HeroSection() {
    const { t } = useI18n();
    const container: Variants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
            }
        }
    };

    const item: Variants = {
        hidden: { opacity: 0, y: 40 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
    };

    return (
        <section className="gradient-hero relative w-full min-h-[calc(100vh-88px)] flex flex-col justify-center items-center overflow-hidden bg-background text-foreground transition-colors duration-500">


            {/* Декоративные метки (крестики) */}
            <div className="absolute top-4 left-4 w-4 h-4 flex items-center justify-center opacity-50 z-20 hidden md:flex"><div className="w-full h-px bg-primary absolute"></div><div className="h-full w-px bg-primary absolute"></div></div>
            <div className="absolute top-4 right-4 w-4 h-4 flex items-center justify-center opacity-50 z-20 hidden md:flex"><div className="w-full h-px bg-primary absolute"></div><div className="h-full w-px bg-primary absolute"></div></div>
            <div className="absolute bottom-4 left-4 w-4 h-4 flex items-center justify-center opacity-50 z-20 hidden md:flex"><div className="w-full h-px bg-primary absolute"></div><div className="h-full w-px bg-primary absolute"></div></div>
            <div className="absolute bottom-4 right-4 w-4 h-4 flex items-center justify-center opacity-50 z-20 hidden md:flex"><div className="w-full h-px bg-primary absolute"></div><div className="h-full w-px bg-primary absolute"></div></div>

            {/* Технические детали (Углы) */}
            <div className="absolute top-6 left-12 font-mono text-xs text-stone-500 uppercase tracking-widest z-10 hidden md:block">
                {t.hero.badge}
            </div>
            <div className="absolute top-6 right-12 font-mono text-xs text-stone-500 uppercase tracking-widest z-10 hidden md:block">
                {t.hero.badgeTopRight}
            </div>
            <div className="absolute bottom-6 left-12 font-mono text-xs text-stone-500 uppercase tracking-widest z-10 hidden md:block">
                {t.hero.badgeBottomLeft}
            </div>
            <div className="absolute bottom-6 right-12 font-mono text-xs text-stone-500 uppercase tracking-widest z-10 hidden md:block">
                {t.hero.badgeBottomRight}
            </div>

            {/* Главная Типографика (По центру) */}
            <div className="relative z-10 w-full max-w-5xl px-6 text-center">
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="flex flex-col items-center"
                >
                    <motion.div variants={item} className="mb-6">
                        <span className="text-primary text-xs md:text-sm font-bold tracking-[0.3em] uppercase block">
                            {t.hero.badgeTopLeft}
                        </span>
                    </motion.div>

                    <motion.h1 className="text-6xl md:text-7xl lg:text-9xl font-light uppercase tracking-normal text-foreground leading-none mb-8 flex flex-col items-center gap-2">
                        <motion.div variants={item}>
                            <span className="block">{t.hero.title1}</span>
                        </motion.div>
                        <motion.div variants={item}>
                            <span className="block text-primary">{t.hero.title2}</span>
                        </motion.div>
                    </motion.h1>

                    <motion.div variants={item} className="mb-12">
                        <p className="max-w-md mx-auto text-sm md:text-base text-stone-500 lg:text-foreground/60 transition-colors duration-500">
                            {t.hero.description} <span className="text-foreground font-semibold">{t.hero.descriptionHighlight}</span> {t.hero.descriptionEnd}
                        </p>
                    </motion.div>

                    <motion.div variants={item}>
                        <button className="bg-transparent border border-primary text-primary hover:bg-primary hover:text-background px-10 py-4 w-full sm:w-auto font-mono uppercase tracking-widest transition-all duration-300">
                            {t.hero.ctaPrimary}
                        </button>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
