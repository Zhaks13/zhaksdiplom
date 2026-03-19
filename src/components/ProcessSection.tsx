"use client";

import { useState, useEffect } from "react";
import { motion, Variants, AnimatePresence } from "framer-motion";
import { Settings2, Hammer, SearchCheck, Truck } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

export default function ProcessSection() {
    const { t } = useI18n();
    const [activeStep, setActiveStep] = useState<number | null>(null);

    // Блокировка скролла при открытом модальном окне
    useEffect(() => {
        if (activeStep !== null) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [activeStep]);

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

    const steps = [
        {
            icon: Settings2,
            ...t.process.steps[0]
        },
        {
            icon: Hammer,
            ...t.process.steps[1]
        },
        {
            icon: SearchCheck,
            ...t.process.steps[2]
        },
        {
            icon: Truck,
            ...t.process.steps[3]
        }
    ];

    return (
        <section id="process" className="gradient-section py-16 lg:py-24 px-6 bg-secondary/10 border-y border-foreground/5 text-foreground transition-colors duration-500 overflow-hidden relative">

            <div className="max-w-6xl mx-auto w-full relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-12 lg:mb-16"
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-sans font-light uppercase tracking-wide text-foreground mb-4">
                        {t.process.title} <span className="text-primary">{t.process.titleHighlight}</span>
                    </h2>
                    <div className="w-24 h-px bg-primary"></div>
                </motion.div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16 relative"
                >
                    {/* Линия соединения (видна только на десктопе) */}
                    <div className="hidden lg:block absolute top-[28px] left-[10%] right-[10%] h-[1px] bg-border -z-10"></div>

                    {steps.map((step, index) => {
                        const Icon = step.icon;
                        return (
                            <motion.div
                                key={index}
                                variants={item}
                                onClick={() => setActiveStep(index)}
                                className="flex flex-col relative group cursor-pointer"
                            >
                                <div className="w-14 h-14 mb-8 rounded-none border-2 border-border flex items-center justify-center bg-background group-hover:bg-primary/10 group-hover:border-primary transition-all duration-500 mx-auto lg:mx-0 relative">
                                    {/* Mетки по углам для индустриального стиля */}
                                    <div className="absolute -top-1 -left-1 w-2 h-2 border-l border-t border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <div className="absolute -bottom-1 -right-1 w-2 h-2 border-r border-b border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <Icon className="w-6 h-6 text-foreground group-hover:text-primary transition-colors duration-500" strokeWidth={1.5} />
                                </div>
                                <div className="text-center lg:text-left">
                                    <h3 className="text-xl md:text-xl font-sans font-light uppercase tracking-widest mb-4 text-foreground border-b border-border pb-3 inline-block group-hover:text-primary transition-colors duration-300">
                                        <span className="text-primary mr-3 opacity-90">[{step.num}]</span>
                                        {step.title}
                                    </h3>
                                    <p className="text-foreground/70 leading-relaxed text-sm group-hover:text-foreground transition-colors duration-300">
                                        {step.desc}
                                    </p>
                                    <div className="mt-6 text-primary text-xs font-mono uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        [ ЧИТАТЬ_ДАЛЕЕ ]
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>

            {/* Модальное окно (Industrial Blueprint) */}
            <AnimatePresence>
                {activeStep !== null && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8">
                        {/* Затемненный фон */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setActiveStep(null)}
                            className="absolute inset-0 bg-background/90 backdrop-blur-sm cursor-pointer"
                        ></motion.div>

                        {/* Само модальное окно */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-secondary border-2 border-border p-6 md:p-10 shadow-[0_0_50px_rgba(255,107,0,0.1)] z-10"
                        >
                            {/* Индустриальные углы */}
                            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary -translate-x-1/2 -translate-y-1/2 bg-background z-10"></div>
                            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary translate-x-1/2 -translate-y-1/2 bg-background z-10"></div>
                            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary -translate-x-1/2 translate-y-1/2 bg-background z-10"></div>
                            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary translate-x-1/2 translate-y-1/2 bg-background z-10"></div>

                            {/* Кнопка закрытия [ X ] */}
                            <button
                                onClick={() => setActiveStep(null)}
                                className="absolute top-6 right-6 font-mono text-xl font-bold tracking-widest text-stone-500 hover:text-primary transition-colors bg-transparent border-none cursor-pointer"
                                aria-label="Close modal"
                            >
                                [ X ]
                            </button>

                            {/* Контент */}
                            <div className="flex flex-col gap-6 pt-4">
                                <div className="flex items-center gap-6 mb-4">
                                    <div className="w-16 h-16 border border-primary/30 flex items-center justify-center bg-primary/5 shrink-0">
                                        {(() => {
                                            const ActiveIcon = steps[activeStep].icon;
                                            return <ActiveIcon className="w-8 h-8 text-primary" strokeWidth={1.5} />;
                                        })()}
                                    </div>
                                    <div>
                                        <div className="text-primary font-mono text-sm tracking-widest mb-2 uppercase flex items-center gap-2">
                                            <span>//</span> {t.process.badge} <span>//</span>
                                        </div>
                                        <h3 className="text-3xl font-mono font-bold uppercase tracking-widest text-foreground">
                                            <span className="text-primary mr-4 opacity-50">[{steps[activeStep].num}]</span>
                                            {steps[activeStep].title}
                                        </h3>
                                    </div>
                                </div>
                                <div className="w-full h-px bg-border my-2"></div>
                                <p className="text-stone-300 font-mono text-base md:text-lg leading-relaxed antialiased">
                                    {(steps[activeStep] as any).fullDesc}
                                </p>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}
