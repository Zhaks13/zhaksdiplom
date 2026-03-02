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
        <section className="relative w-full min-h-[calc(100vh-88px)] flex flex-col justify-center items-center overflow-hidden bg-background text-foreground transition-colors duration-500">


            {/* Технические детали (Углы) */}
            <div className="absolute top-6 left-6 font-mono text-xs text-stone-500 uppercase tracking-widest z-10 hidden md:block">
                {t.hero.badge}
            </div>
            <div className="absolute top-6 right-6 font-mono text-xs text-stone-500 uppercase tracking-widest z-10 hidden md:block">
                LAT: 51.1694° N / LON: 71.4491° E
            </div>
            <div className="absolute bottom-6 left-6 font-mono text-xs text-stone-500 uppercase tracking-widest z-10 hidden md:block">
                HUMIDITY: 8-10% // PREMIUM SOLID WOOD
            </div>
            <div className="absolute bottom-6 right-6 font-mono text-xs text-stone-500 uppercase tracking-widest z-10 hidden md:block">
                SCROLL TO EXPLORE ↓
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
                            ИНЖЕНЕРНЫЙ ПОДХОД К ДЕРЕВУ
                        </span>
                    </motion.div>

                    <motion.h1 className="text-6xl md:text-7xl lg:text-9xl font-black uppercase tracking-normal text-foreground leading-none mb-8 flex flex-col items-center gap-2">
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
                        <button className="bg-transparent border-2 border-primary text-foreground hover:bg-primary hover:text-background px-10 py-5 w-full sm:w-auto font-bold uppercase tracking-widest rounded-none transition-all duration-300 transform">
                            {t.hero.ctaPrimary}
                        </button>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
