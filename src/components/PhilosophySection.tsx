"use client";

import { motion, Variants } from "framer-motion";
import { DraftingCompass, Microscope, Zap } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

export default function PhilosophySection() {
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
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };



    return (
        <section className="gradient-section py-16 lg:py-24 px-6 bg-background text-foreground transition-colors duration-500 border-t border-border">
            <div className="max-w-6xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-center mb-12 lg:mb-16"
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-mono font-bold uppercase tracking-tight leading-tight text-foreground">
                        {t.philosophy.title} <span className="text-primary">{t.philosophy.titleHighlight}</span>
                    </h2>
                </motion.div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16"
                >
                    <div className="flex flex-col items-center text-center group">
                        <div className="w-20 h-20 mb-8 rounded-none border border-border flex items-center justify-center bg-transparent group-hover:bg-primary/5 transition-all duration-500 relative">
                            {/* Крестики-метки */}
                            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary translate-x-1/2 translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <DraftingCompass className="w-10 h-10 text-primary transition-colors duration-500" strokeWidth={1.5} />
                        </div>
                        <h3 className="text-lg md:text-xl font-mono font-bold uppercase tracking-widest mb-4 text-foreground border-b border-primary/30 pb-2">
                            {t.services.flagships.title}
                        </h3>
                        <p className="text-stone-500 dark:text-stone-400 leading-relaxed text-sm md:text-base">
                            {t.services.flagships.desc}
                        </p>
                    </div>
                    <div className="flex flex-col items-center text-center group">
                        <div className="w-20 h-20 mb-8 rounded-none border border-border flex items-center justify-center bg-transparent group-hover:bg-primary/5 transition-all duration-500 relative">
                            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary translate-x-1/2 translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <Microscope className="w-10 h-10 text-primary transition-colors duration-500" strokeWidth={1.5} />
                        </div>
                        <h3 className="text-lg md:text-xl font-mono font-bold uppercase tracking-widest mb-4 text-foreground border-b border-primary/30 pb-2">
                            {t.services.custom.title}
                        </h3>
                        <p className="text-stone-500 dark:text-stone-400 leading-relaxed text-sm md:text-base">
                            {t.services.custom.desc}
                        </p>
                    </div>
                    <div className="flex flex-col items-center text-center group">
                        <div className="w-20 h-20 mb-8 rounded-none border border-border flex items-center justify-center bg-transparent group-hover:bg-primary/5 transition-all duration-500 relative">
                            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary translate-x-1/2 translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <Zap className="w-10 h-10 text-primary transition-colors duration-500" strokeWidth={1.5} />
                        </div>
                        <h3 className="text-lg md:text-xl font-mono font-bold uppercase tracking-widest mb-4 text-foreground border-b border-primary/30 pb-2">
                            {t.philosophy.stats.experience_label}
                        </h3>
                        <p className="text-stone-500 dark:text-stone-400 leading-relaxed text-sm md:text-base">
                            {t.philosophy.text1}
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
