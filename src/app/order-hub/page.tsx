"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useI18n } from "@/i18n/I18nProvider";
import Link from "next/link";
import { Package, DraftingCompass } from "lucide-react";

export default function OrderHubPage() {
    const { t } = useI18n();

    return (
        <div className="flex flex-col min-h-screen">
            <Header />

            <main className="flex-1 flex flex-col items-center justify-center w-full bg-background transition-colors duration-500 pt-32 pb-24 px-6 border-b border-border">
                <div className="max-w-5xl mx-auto w-full">

                    {/* Header Block */}
                    <div className="text-center mb-24 relative mt-8 lg:mt-16">
                        <h1 className="text-3xl md:text-5xl font-mono font-bold uppercase tracking-widest text-foreground inline-block relative cursor-default">
                            {t.orderHub.title}
                            {/* Decorative framing */}
                            <div className="absolute -top-4 -left-6 w-4 h-4 border-t-2 border-l-2 border-primary opacity-50"></div>
                            <div className="absolute -top-4 -right-6 w-4 h-4 border-t-2 border-r-2 border-primary opacity-50"></div>
                            <div className="absolute -bottom-4 -left-6 w-4 h-4 border-b-2 border-l-2 border-primary opacity-50"></div>
                            <div className="absolute -bottom-4 -right-6 w-4 h-4 border-b-2 border-r-2 border-primary opacity-50"></div>
                        </h1>
                    </div>

                    {/* Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 pl-2 pr-2">

                        {/* CARD 1: Ready-made */}
                        <div className="group border-2 border-border bg-secondary hover:border-primary/50 transition-colors p-8 md:p-12 relative flex flex-col h-full">
                            <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 flex items-center justify-center border-b border-l border-border group-hover:bg-primary/10 transition-colors">
                                <Package className="w-8 h-8 text-primary" strokeWidth={1.5} />
                            </div>

                            <h2 className="text-2xl font-mono font-bold uppercase tracking-widest text-foreground mb-4 pr-16 mt-2">
                                <span className="text-primary mr-2 opacity-80">{"//"}</span>
                                {t.orderHub.ready.title}
                            </h2>
                            <p className="text-stone-400 font-mono text-sm leading-relaxed mb-10 flex-grow">
                                {t.orderHub.ready.desc}
                            </p>

                            <Link
                                href="/#products"
                                className="block w-full text-center border-2 border-border bg-background text-foreground hover:bg-primary hover:text-background hover:border-primary px-6 py-4 font-mono uppercase tracking-widest font-bold transition-all duration-300 relative overflow-hidden"
                            >
                                <span className="relative z-10">{t.orderHub.ready.button}</span>
                                <div className="absolute inset-0 bg-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                            </Link>

                            {/* Corner accents */}
                            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-primary opacity-0 group-hover:opacity-100 transition-opacity translate-y-1/2 -translate-x-1/2"></div>
                        </div>

                        {/* CARD 2: Custom */}
                        <div className="group border-2 border-border bg-secondary hover:border-primary/50 transition-colors p-8 md:p-12 relative flex flex-col h-full">
                            <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 flex items-center justify-center border-b border-l border-border group-hover:bg-primary/10 transition-colors">
                                <DraftingCompass className="w-8 h-8 text-primary" strokeWidth={1.5} />
                            </div>

                            <h2 className="text-2xl font-mono font-bold uppercase tracking-widest text-foreground mb-4 pr-16 mt-2">
                                <span className="text-primary mr-2 opacity-80">{"//"}</span>
                                {t.orderHub.custom.title}
                            </h2>
                            <p className="text-stone-400 font-mono text-sm leading-relaxed mb-10 flex-grow">
                                {t.orderHub.custom.desc}
                            </p>

                            <Link
                                href="/custom"
                                className="block w-full text-center border-2 border-primary bg-primary/10 text-primary hover:bg-primary hover:text-background px-6 py-4 font-mono uppercase tracking-widest font-bold transition-all duration-300 shadow-[0_0_15px_rgba(255,107,0,0.1)] hover:shadow-[0_0_20px_rgba(255,107,0,0.4)]"
                            >
                                {t.orderHub.custom.button}
                            </Link>

                            {/* Corner accents */}
                            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary opacity-0 group-hover:opacity-100 transition-opacity -translate-y-1/2 -translate-x-1/2"></div>
                        </div>

                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
