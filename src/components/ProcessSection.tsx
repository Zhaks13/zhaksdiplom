"use client";

import { motion, Variants } from "framer-motion";
import { Settings2, Hammer, SearchCheck, Truck } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

export default function ProcessSection() {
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
        <section className="py-32 lg:py-48 px-6 bg-secondary/10 border-y border-foreground/5 text-foreground transition-colors duration-500 overflow-hidden relative">



            <div className="max-w-6xl mx-auto w-full relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-24 lg:mb-32"
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-wide text-foreground mb-4">
                        {t.process.title} <span className="text-primary">{t.process.titleHighlight}</span>
                    </h2>
                    <div className="w-24 h-1 bg-primary"></div>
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
                                className="flex flex-col relative group"
                            >
                                <div className="w-14 h-14 mb-8 rounded-full border-2 border-border flex items-center justify-center bg-background group-hover:bg-primary group-hover:border-primary transition-all duration-500 mx-auto lg:mx-0">
                                    <Icon className="w-6 h-6 text-primary group-hover:text-background transition-colors duration-500" strokeWidth={1.5} />
                                </div>
                                <div className="text-center lg:text-left">
                                    <h3 className="text-xl md:text-xl font-bold uppercase tracking-widest mb-4 text-foreground">
                                        <span className="text-primary mr-2 opacity-70">{step.num}</span>
                                        {step.title}
                                    </h3>
                                    <p className="text-foreground/70 leading-relaxed text-sm">
                                        {step.desc}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
