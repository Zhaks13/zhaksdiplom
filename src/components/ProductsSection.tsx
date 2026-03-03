"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

type Product = {
    id: string;
    name: string;
    description: string;
    basePrice: number;
    image: string;
};

const getLocalProducts = (t: any): Product[] => [
    {
        id: "river",
        name: `River Series // ${t.services.custom.title}`, // Just as a placeholder for the demo
        description: t.services.custom.desc,
        basePrice: 250000,
        image: "/images/product-1.jpg"
    },
    {
        id: "monolith",
        name: `Monolith // ${t.services.flagships.title}`,
        description: t.services.flagships.desc,
        basePrice: 180000,
        image: "/images/product-2.jpg"
    }
];

const sizes = [
    { id: 'S', name: 'S', dimensions: '160x80 см', multiplier: 1 },
    { id: 'M', name: 'M', dimensions: '200x90 см', multiplier: 1.3 },
    { id: 'L', name: 'L', dimensions: '240x100 см', multiplier: 1.6 }
];

const colors = [
    { id: 'black', name: 'Угольный черный', colorClass: 'bg-[#1a1a1a]' },
    { id: 'blue', name: 'Глубокий синий', colorClass: 'bg-blue-900' },
    { id: 'clear', name: 'Прозрачный', colorClass: 'bg-white/20' }
];

export default function ProductsSection() {
    const { t, language } = useI18n();
    const products = getLocalProducts(t);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [selectedSize, setSelectedSize] = useState(sizes[1]);
    const [selectedColor, setSelectedColor] = useState(colors[0]);

    // Сброс настроек при открытии модалки (если нужно, можно вынести в useEffect, но пока так норм)
    const openModal = (product: Product) => {
        setSelectedSize(sizes[1]); // Default M
        setSelectedColor(colors[0]);
        setSelectedProduct(product);
    };

    const finalPrice = selectedProduct ? (selectedProduct.basePrice * selectedSize.multiplier) : 0;

    return (
        <section className="py-32 lg:py-48 px-6 bg-background text-foreground transition-colors duration-500 min-h-screen">
            <div className="max-w-6xl mx-auto w-full">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-wide text-center mb-24 lg:mb-32">
                    {t.header.nav.flagships}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {products.map(product => (
                        <div key={product.id} className="group cursor-pointer">
                            <div className="h-80 md:h-96 w-full bg-secondary rounded-2xl overflow-hidden relative mb-6 border border-border">
                                {/* Изображение (пока заглушка через CSS, но прописан URL) */}
                                <div
                                    className="absolute inset-0 bg-cover bg-center opacity-80 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-105 transform"
                                    style={{ backgroundImage: `url(${product.image})` }}
                                ></div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                                <div className="absolute bottom-6 left-6 right-6">
                                    <h3 className="text-2xl font-bold text-white uppercase tracking-wider mb-2">
                                        {product.name}
                                    </h3>
                                    <p className="text-stone-300 text-sm line-clamp-2">
                                        {product.description}
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                <div className="text-2xl font-black text-foreground">
                                    {product.basePrice.toLocaleString("ru-RU")} ₸
                                </div>
                                <button
                                    onClick={() => openModal(product)}
                                    className="relative text-foreground hover:text-primary px-6 py-3 font-medium uppercase tracking-widest transition-colors duration-300 border-b border-foreground/20 hover:border-primary w-full sm:w-auto text-center"
                                >
                                    {t.hero.ctaSecondary}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Модальное окно */}
            <AnimatePresence>
                {selectedProduct && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
                        onClick={() => setSelectedProduct(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.95, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.95, y: 20 }}
                            className="bg-background w-full max-w-6xl h-[90vh] lg:h-[85vh] rounded-2xl flex flex-col lg:flex-row overflow-hidden border border-border/50 shadow-2xl relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Левая часть: Зона 3D */}
                            <div className="w-full lg:w-[60%] h-1/2 lg:h-full bg-secondary relative flex items-center justify-center overflow-hidden">
                                {/* В модальном окне инженерная сетка удалена для премиум-минимализма */}

                                <span className="text-stone-500 font-mono tracking-widest text-sm relative z-10 border border-stone-800 bg-stone-950/50 px-6 py-3 rounded-full backdrop-blur-sm">
                                    [ Интерактивная 3D Модель ]
                                </span>

                                <button
                                    onClick={() => setSelectedProduct(null)}
                                    className="absolute top-6 left-6 z-20 w-12 h-12 bg-background/50 hover:bg-background/80 border border-border/50 backdrop-blur-md rounded-full flex items-center justify-center text-foreground transition-colors"
                                >
                                    <X size={24} />
                                </button>

                                <div className="absolute bottom-6 right-6 font-mono text-xs text-stone-500 hidden sm:block">
                                    PREVIEW MODE: {selectedProduct.id.toUpperCase()}
                                </div>
                            </div>

                            {/* Правая часть: Настройки */}
                            <div className="w-full lg:w-[40%] h-1/2 lg:h-full bg-background overflow-y-auto p-6 lg:p-10 flex flex-col border-l border-border/50">
                                <h3 className="text-2xl font-black uppercase tracking-wide text-foreground mb-2">
                                    {selectedProduct.name.split('//')[0].trim()}
                                </h3>
                                <p className="text-stone-500 text-sm mb-10">
                                    Собственное производство. Гарантия геометрии.
                                </p>

                                {/* Настройка: Размер */}
                                <div className="mb-10">
                                    <h4 className="text-xs font-bold uppercase tracking-widest text-foreground/70 mb-4">
                                        Размер (Д х Ш)
                                    </h4>
                                    <div className="grid grid-cols-3 gap-3">
                                        {sizes.map(size => (
                                            <button
                                                key={size.id}
                                                onClick={() => setSelectedSize(size)}
                                                className={`flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl border-2 transition-all ${selectedSize.id === size.id
                                                    ? 'border-primary bg-primary/5'
                                                    : 'border-border/50 hover:border-primary/50'
                                                    }`}
                                            >
                                                <span className={`text-xl font-bold mb-1 ${selectedSize.id === size.id ? 'text-primary' : 'text-foreground'}`}>
                                                    {size.name}
                                                </span>
                                                <span className="text-xs text-stone-500 font-mono">
                                                    {size.dimensions}
                                                </span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Настройка: Цвет / Заливка */}
                                <div className="mb-12">
                                    <h4 className="text-xs font-bold uppercase tracking-widest text-foreground/70 mb-4">
                                        Цвет заливки
                                    </h4>
                                    <div className="flex gap-4">
                                        {colors.map(color => (
                                            <button
                                                key={color.id}
                                                onClick={() => setSelectedColor(color)}
                                                className={`group relative w-12 h-12 rounded-full border-2 transition-all ${selectedColor.id === color.id
                                                    ? 'border-primary scale-110'
                                                    : 'border-transparent hover:border-foreground/30'
                                                    }`}
                                                title={color.name}
                                            >
                                                <span className={`absolute inset-1 rounded-full ${color.colorClass} border border-border/30`}></span>
                                            </button>
                                        ))}
                                    </div>
                                    <p className="text-sm text-foreground font-medium mt-4">
                                        Выбран: <span className="text-primary">{selectedColor.name}</span>
                                    </p>
                                </div>

                                {/* Итог и Кнопка */}
                                <div className="mt-auto pt-8 border-t border-border">
                                    <div className="flex flex-col mb-6">
                                        <span className="text-sm text-stone-500 uppercase tracking-widest font-semibold mb-1">
                                            Итоговая стоимость
                                        </span>
                                        <div className="text-4xl lg:text-5xl font-black text-foreground tracking-tight">
                                            {finalPrice.toLocaleString("ru-RU")} ₸
                                        </div>
                                    </div>

                                    <button className="w-full relative text-foreground hover:text-primary py-5 font-medium text-lg uppercase tracking-widest transition-colors duration-300 border border-border hover:border-primary rounded-none bg-background">
                                        {t.header.cta}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
