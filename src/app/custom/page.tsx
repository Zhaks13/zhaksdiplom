"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { PenTool, Search, Wrench } from "lucide-react";
import { motion } from "framer-motion";

export default function CustomPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />

            <main className="flex-1 flex flex-col w-full bg-background transition-colors duration-500 pt-20">
                {/* Hero Раздел Ателье */}
                <section className="relative w-full min-h-[60vh] flex items-center justify-center overflow-hidden bg-stone-950 text-white">
                    {/* Топографический фон */}
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay"
                        style={{ backgroundImage: "url('/images/topo.jpg')" }}
                    ></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-stone-950/80 via-stone-950/60 to-stone-950"></div>

                    <div className="relative z-10 max-w-4xl mx-auto px-6 text-center mt-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-primary font-bold tracking-[0.3em] uppercase text-xs md:text-sm mb-6">
                                ИНДИВИДУАЛЬНОЕ ПРОЕКТИРОВАНИЕ
                            </h2>
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-none mb-8">
                                СТОЛЯРНОЕ АТЕЛЬЕ
                            </h1>
                            <p className="text-stone-400 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
                                20 лет мы создаем эксклюзивные решения из массива карагача. Если ваш проект требует нестандартной инженерии, особых габаритов или уникального дизайна — мы разработаем его с нуля.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Процесс Ателье */}
                <section className="py-24 px-6 bg-background relative border-b border-border">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16 shrink-0">
                            <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-foreground">
                                Процесс Ателье
                            </h3>
                            <div className="w-16 h-1 bg-primary mx-auto mt-6"></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            {/* Шаг 1 */}
                            <div className="flex flex-col items-center text-center group">
                                <div className="w-20 h-20 rounded-2xl bg-stone-100 dark:bg-stone-900 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-500">
                                    <PenTool className="w-8 h-8 text-foreground group-hover:text-background transition-colors" />
                                </div>
                                <h4 className="text-xl font-bold uppercase tracking-wider mb-4 text-foreground">
                                    Брифинг и Чертежи
                                </h4>
                                <p className="text-stone-500 text-sm leading-relaxed max-w-xs">
                                    Анализ вашей идеи, создание инженерной модели и технической документации.
                                </p>
                            </div>
                            {/* Шаг 2 */}
                            <div className="flex flex-col items-center text-center group">
                                <div className="w-20 h-20 rounded-2xl bg-stone-100 dark:bg-stone-900 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-500">
                                    <Search className="w-8 h-8 text-foreground group-hover:text-background transition-colors" />
                                </div>
                                <h4 className="text-xl font-bold uppercase tracking-wider mb-4 text-foreground">
                                    Подбор слэба
                                </h4>
                                <p className="text-stone-500 text-sm leading-relaxed max-w-xs">
                                    Утверждение конкретного среза дерева под вашу задачу из нашего премиального запаса.
                                </p>
                            </div>
                            {/* Шаг 3 */}
                            <div className="flex flex-col items-center text-center group">
                                <div className="w-20 h-20 rounded-2xl bg-stone-100 dark:bg-stone-900 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-500">
                                    <Wrench className="w-8 h-8 text-foreground group-hover:text-background transition-colors" />
                                </div>
                                <h4 className="text-xl font-bold uppercase tracking-wider mb-4 text-foreground">
                                    Ручная работа
                                </h4>
                                <p className="text-stone-500 text-sm leading-relaxed max-w-xs">
                                    Кропотливая реализация проекта главным мастером с 20-летним стажем.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Форма брифа */}
                <section className="py-24 px-6 bg-stone-50 dark:bg-stone-900/20">
                    <div className="max-w-3xl mx-auto w-full bg-background p-8 md:p-12 rounded-3xl border border-border shadow-2xl">
                        <div className="mb-10 text-center">
                            <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-foreground mb-4">
                                Оставить заявку на разработку
                            </h3>
                            <p className="text-stone-500 text-sm">
                                Опишите вашу идею, и мы рассчитаем стоимость и сроки индивидуального производства.
                            </p>
                        </div>

                        <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-foreground/70">Имя</label>
                                    <input
                                        type="text"
                                        placeholder="Ваше имя"
                                        className="w-full bg-stone-100 dark:bg-stone-900 border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors font-medium"
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-foreground/70">Телефон / WhatsApp</label>
                                    <input
                                        type="text"
                                        placeholder="+7 (___) ___-__-__"
                                        className="w-full bg-stone-100 dark:bg-stone-900 border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors font-medium font-mono"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-foreground/70">Краткое описание идеи</label>
                                <textarea
                                    rows={4}
                                    placeholder="Размеры, пожелания по дереву и смоле, назначение стола..."
                                    className="w-full bg-stone-100 dark:bg-stone-900 border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors resize-none font-medium"
                                ></textarea>
                            </div>

                            <div className="flex flex-col items-center justify-center w-full mt-2">
                                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-border border-dashed rounded-xl cursor-pointer bg-stone-50 dark:bg-stone-900/50 hover:bg-stone-100 dark:hover:bg-stone-900 transition-colors">
                                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                        <svg className="w-8 h-8 mb-3 text-stone-400 group-hover:text-primary transition-colors" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2" />
                                        </svg>
                                        <p className="mb-2 text-sm text-stone-500 font-medium"><span className="font-bold underline text-foreground">Нажмите для загрузки</span> или перетащите файл</p>
                                        <p className="text-xs text-stone-400 font-mono text-center max-w-[250px] uppercase">Прикрепить референс / чертеж<br />(PNG, JPG, PDF)</p>
                                    </div>
                                    <input type="file" className="hidden" />
                                </label>
                            </div>

                            <button className="w-full bg-primary hover:bg-primary/90 text-background font-bold text-lg py-5 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/20 active:translate-y-0 uppercase tracking-widest mt-6">
                                ОТПРАВИТЬ НА ОЦЕНКУ
                            </button>
                        </form>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
}
