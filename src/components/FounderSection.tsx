"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";

export default function FounderSection() {
    const { t } = useI18n();
    return (
        <section id="about" className="gradient-section-alt py-16 lg:py-24 px-6 bg-background text-foreground transition-colors duration-500 overflow-hidden relative">

            <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">

                {/* Левая часть: Фото */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="col-span-1 lg:col-span-5 relative"
                >
                    <div className="aspect-[3/4] relative overflow-hidden rounded-none border-2 border-border">
                        {/* Изображение основателя (через CSS bg для простоты, grayscale) */}
                        <div
                            className="absolute inset-0 bg-cover bg-center grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
                            style={{ backgroundImage: `url('/images/founder.jpg')` }}
                        ></div>

                        <div className="absolute bottom-4 left-4 right-4 bg-background/90 border border-border p-4 rounded-none">
                            <p className="text-foreground font-mono font-bold tracking-widest uppercase text-sm text-center">
                                {t.founderSection.imageBadge}
                            </p>
                        </div>
                    </div>

                    {/* Декоративный элемент сзади (Индустриальные метки) */}
                    <div className="absolute -top-4 -left-4 w-8 h-8 border-l-2 border-t-2 border-primary -z-10"></div>
                    <div className="absolute -bottom-4 -right-4 w-8 h-8 border-r-2 border-b-2 border-primary -z-10"></div>
                </motion.div>

                {/* Правая часть: Текст */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    className="col-span-1 lg:col-span-7 flex flex-col justify-center"
                >
                    <h3 className="text-primary font-sans font-light tracking-[0.2em] uppercase text-xs md:text-sm mb-4">
                        {t.founderSection.subtitle}
                    </h3>

                    <h2 className="text-4xl md:text-5xl lg:text-5xl font-sans font-light uppercase tracking-wide text-foreground leading-tight mb-8">
                        {t.founderSection.title}
                    </h2>

                    <div className="space-y-6 text-stone-600 dark:text-stone-300 text-lg md:text-xl leading-relaxed">
                        <p>
                            {t.founderSection.text1}
                        </p>
                        <p>
                            {t.founderSection.text2}
                        </p>
                    </div>

                    {/* Подпись */}
                    <div className="mt-12 flex items-center gap-6">
                        <div className="w-16 h-px bg-primary/50"></div>
                        <div className="flex flex-col">
                            {/* Индустриальная подпись-штамп */}
                            <span className="font-mono text-xl text-primary mb-1 tracking-widest uppercase border border-primary px-3 py-1 inline-block w-max">
                                {t.founderSection.signatureName}
                            </span>
                            <span className="text-xs uppercase tracking-widest text-stone-500 font-mono mt-2">
                                {t.founderSection.signatureRole}
                            </span>
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
