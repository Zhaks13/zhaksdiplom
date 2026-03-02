"use client";

import { motion } from "framer-motion";

export default function FounderSection() {
    return (
        <section className="py-32 lg:py-48 px-6 bg-background text-foreground transition-colors duration-500 overflow-hidden relative">

            <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">

                {/* Левая часть: Фото */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="col-span-1 lg:col-span-5 relative"
                >
                    <div className="aspect-[3/4] relative overflow-hidden rounded-2xl border border-border shadow-2xl">
                        {/* Изображение основателя (через CSS bg для простоты, grayscale) */}
                        <div
                            className="absolute inset-0 bg-cover bg-center grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
                            style={{ backgroundImage: `url('/images/founder.jpg')` }}
                        ></div>

                        {/* Плашка внизу */}
                        <div className="absolute bottom-4 left-4 right-4 bg-background/80 backdrop-blur-md border border-border/50 p-4 rounded-xl">
                            <p className="text-foreground font-bold tracking-widest uppercase text-sm text-center">
                                20 лет работы с массивом
                            </p>
                        </div>
                    </div>

                    {/* Декоративный элемент сзади */}
                    <div className="absolute -top-6 -left-6 w-32 h-32 border-l-2 border-t-2 border-primary/30 rounded-tl-3xl -z-10"></div>
                    <div className="absolute -bottom-6 -right-6 w-32 h-32 border-r-2 border-b-2 border-primary/30 rounded-br-3xl -z-10"></div>
                </motion.div>

                {/* Правая часть: Текст */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    className="col-span-1 lg:col-span-7 flex flex-col justify-center"
                >
                    <h3 className="text-primary font-bold tracking-[0.2em] uppercase text-sm md:text-base mb-4">
                        ОТ ИНДИВИДУАЛЬНОГО К ИДЕАЛЬНОМУ
                    </h3>

                    <h2 className="text-4xl md:text-5xl lg:text-5xl font-black uppercase tracking-wide text-foreground leading-tight mb-8">
                        ИСТОРИЯ ОДНОГО МАСТЕРА И СОТЕН ПРОЕКТОВ.
                    </h2>

                    <div className="space-y-6 text-stone-600 dark:text-stone-300 text-lg md:text-xl leading-relaxed">
                        <p>
                            Двадцать лет я делал мебель на заказ. Воплощал любые фантазии клиентов. Это был колоссальный опыт, но в кастомном производстве всегда есть место компромиссу. Сегодня мы меняем правила.
                        </p>
                        <p>
                            Мы взяли всё лучшее из нашего опыта, нашли идеальные эргономические пропорции и создали серийный продукт, за который я ручаюсь лично. Никаких случайных размеров. Только выверенная инженерия и живой карагач.
                        </p>
                    </div>

                    {/* Подпись */}
                    <div className="mt-12 flex items-center gap-6">
                        <div className="w-16 h-px bg-primary/50"></div>
                        <div className="flex flex-col">
                            {/* Имитация рукописного шрифта через курсив и кастомный serif (или просто italic) */}
                            <span className="font-serif italic text-3xl text-foreground mb-1 tracking-wider opacity-90">
                                А. Мастер
                            </span>
                            <span className="text-xs uppercase tracking-widest text-stone-500 font-bold">
                                Основатель и главный мастер
                            </span>
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
