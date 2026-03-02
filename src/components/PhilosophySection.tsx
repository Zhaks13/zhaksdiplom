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

    const philosophies = [
        {
            icon: DraftingCompass,
            title: "Выверенная эргономика",
            description: "Мы годами искали идеальные размеры и углы. Наши столы спроектированы так, чтобы быть максимально удобными для жизни и работы."
        },
        {
            icon: Microscope,
            title: "Стабильное качество",
            description: "Конвейерный подход исключает ошибки. Каждый стол проходит одинаково строгий контроль на всех этапах."
        },
        {
            icon: Zap,
            title: "Скорость и предсказуемость",
            description: "Не нужно ждать месяцами разработки чертежей. Вы получаете готовый, проверенный продукт в понятные сроки."
        }
    ];

    return (
        <section className="py-32 lg:py-48 px-6 bg-background text-foreground transition-colors duration-500 border-t border-border">
            <div className="max-w-6xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-center mb-24 lg:mb-32"
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter loading-tight text-foreground">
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
                        <div className="w-20 h-20 mb-8 rounded-full border-2 border-primary/20 flex items-center justify-center bg-secondary/50 group-hover:bg-primary group-hover:border-primary transition-all duration-500">
                            <DraftingCompass className="w-10 h-10 text-primary group-hover:text-background transition-colors duration-500" strokeWidth={1.5} />
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold uppercase tracking-wider mb-4 text-foreground">
                            {t.services.flagships.title}
                        </h3>
                        <p className="text-stone-500 dark:text-stone-400 leading-relaxed text-sm md:text-base">
                            {t.services.flagships.desc}
                        </p>
                    </div>
                    <div className="flex flex-col items-center text-center group">
                        <div className="w-20 h-20 mb-8 rounded-full border-2 border-primary/20 flex items-center justify-center bg-secondary/50 group-hover:bg-primary group-hover:border-primary transition-all duration-500">
                            <Microscope className="w-10 h-10 text-primary group-hover:text-background transition-colors duration-500" strokeWidth={1.5} />
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold uppercase tracking-wider mb-4 text-foreground">
                            {t.services.custom.title}
                        </h3>
                        <p className="text-stone-500 dark:text-stone-400 leading-relaxed text-sm md:text-base">
                            {t.services.custom.desc}
                        </p>
                    </div>
                    <div className="flex flex-col items-center text-center group">
                        <div className="w-20 h-20 mb-8 rounded-full border-2 border-primary/20 flex items-center justify-center bg-secondary/50 group-hover:bg-primary group-hover:border-primary transition-all duration-500">
                            <Zap className="w-10 h-10 text-primary group-hover:text-background transition-colors duration-500" strokeWidth={1.5} />
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold uppercase tracking-wider mb-4 text-foreground">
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
