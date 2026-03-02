"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

export default function FAQSection() {
    const { t } = useI18n();
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleOpen = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const faqs = t.faq.questions;

    return (
        <section className="py-32 lg:py-48 px-6 bg-background text-foreground transition-colors duration-500 border-t border-border">
            <div className="max-w-4xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-24 lg:mb-32"
                >
                    <h2 className="text-3xl md:text-5xl lg:text-5xl font-black uppercase tracking-wide text-foreground">
                        {t.faq.title} <span className="text-primary">{t.faq.titleHighlight}</span>
                    </h2>
                </motion.div>

                <div className="flex flex-col border-t border-stone-800/20 dark:border-stone-800">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="border-b border-stone-800/20 dark:border-stone-800 overflow-hidden"
                            >
                                <button
                                    onClick={() => toggleOpen(index)}
                                    className="w-full flex justify-between items-center py-6 text-left group transition-colors"
                                >
                                    <h3 className="text-lg md:text-xl font-bold uppercase tracking-wide text-foreground group-hover:text-primary transition-colors">
                                        {faq.q}
                                    </h3>
                                    <div className="text-stone-400 group-hover:text-primary ml-4 shrink-0 transition-colors">
                                        {isOpen ? <Minus size={24} /> : <Plus size={24} />}
                                    </div>
                                </button>
                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                        >
                                            <p className="pb-8 text-stone-500 dark:text-stone-400 leading-relaxed max-w-3xl pr-8">
                                                {faq.a}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
