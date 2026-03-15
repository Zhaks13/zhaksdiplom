"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useI18n } from "@/i18n/I18nProvider";

type ProductSize = {
    id: string;
    name: string;
    dimensions: string;
};

type ProductColor = {
    id: string;
    name: string;
    colorClass: string;
    image: string;
};

type Product = {
    id: string;
    name: string;
    basePrice: number;
    description: string;
    sizes: ProductSize[];
    colors: ProductColor[];
};

export default function ProductsSection() {
    const { t } = useI18n();

    const products: Product[] = [
        {
            id: "chess",
            name: t.productsSection.chess.name,
            basePrice: 320000,
            description: t.productsSection.chess.desc,
            sizes: [
                { id: "S", name: "S", dimensions: t.productsSection.chess.sizes.s },
                { id: "M", name: "M", dimensions: t.productsSection.chess.sizes.m },
                { id: "L", name: "L", dimensions: t.productsSection.chess.sizes.l }
            ],
            colors: [
                { id: "black", name: t.productsSection.chess.colors.black, colorClass: "bg-[#1a1a1a]", image: "/images/chess-1.jpg" },
                { id: "blue", name: t.productsSection.chess.colors.blue, colorClass: "bg-blue-900", image: "/images/chess-1.jpg" },
                { id: "red", name: t.productsSection.chess.colors.red, colorClass: "bg-red-800", image: "/images/chess-1.jpg" }
            ]
        },
        {
            id: "calendar",
            name: t.productsSection.calendar.name,
            basePrice: 45000,
            description: t.productsSection.calendar.desc,
            sizes: [
                { id: "S", name: "S", dimensions: t.productsSection.calendar.sizes.s },
                { id: "M", name: "M", dimensions: t.productsSection.calendar.sizes.m }
            ],
            colors: [
                { id: "white", name: t.productsSection.calendar.colors.white, colorClass: "bg-stone-200", image: "/images/calendar.jpg" },
                { id: "black", name: t.productsSection.calendar.colors.black, colorClass: "bg-[#1a1a1a]", image: "/images/calendar.jpg" },
                { id: "blue", name: t.productsSection.calendar.colors.blue, colorClass: "bg-blue-900", image: "/images/calendar.jpg" }
            ]
        }
    ];

    const [activeSelections, setActiveSelections] = useState<Record<string, { sizeId: string; colorId: string }>>({
        chess: { sizeId: "M", colorId: "black" },
        calendar: { sizeId: "S", colorId: "white" }
    });

    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [selectedSize, setSelectedSize] = useState('M');
    const [isCheckout, setIsCheckout] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Стейты для формы заказа
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [whatsapp, setWhatsapp] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [comment, setComment] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('Наличными');
    const [kaspiPhone, setKaspiPhone] = useState('');
    const [errors, setErrors] = useState<{ name?: string; phone?: string; address?: string }>({});

    // Блокировка скролла фона при открытой модалке
    useEffect(() => {
        if (selectedProduct) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.body.style.overflow = '';
        };
    }, [selectedProduct]);

    // Заглушки для галереи
    const galleryImages: Record<string, string[]> = {
        chess: [
            '/images/chess-1.jpg',
            '/images/chess-black.jpg',
            '/images/chess-red.jpg'
        ],
        calendar: [
            '/images/calendar.jpg'
        ]
    };

    const getProductImages = (productId: string | undefined) => {
        if (!productId) return [];
        return galleryImages[productId] || [];
    };

    const [activeImage, setActiveImage] = useState(galleryImages.chess[0]);

    const handleOpenModal = (product: Product) => {
        setSelectedProduct(product);
        setSelectedSize('M'); // сброс размера при открытии
        const initialImages = getProductImages(product.id);
        setActiveImage(initialImages[0] || product.colors[0].image); // сброс картинки
        setIsCheckout(false);
        setIsSuccess(false);
        setName('');
        setPhone('');
        setAddress('');
        setWhatsapp('');
        setQuantity(1);
        setComment('');
        setPaymentMethod('Наличными');
        setKaspiPhone('');
        setErrors({});
    };

    const handleCloseModal = () => {
        setSelectedProduct(null);
    };

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.replace(/[^a-zA-Zа-яА-ЯёЁ\s]/g, '');
        setName(val);
        if (errors.name) setErrors(prev => ({ ...prev, name: undefined }));
    };

    const formatPhoneInput = (value: string) => {
        let val = value.replace(/\D/g, '');
        if (val.startsWith('8')) val = '7' + val.slice(1);
        if (val.length > 11) val = val.substring(0, 11);

        let formatted = '';
        if (val.length > 0) {
            formatted = '+7 ';
            if (val.length > 1) {
                formatted += '(' + val.substring(1, 4);
            }
            if (val.length > 4) {
                formatted += ') ' + val.substring(4, 7);
            }
            if (val.length > 7) {
                formatted += '-' + val.substring(7, 9);
            }
            if (val.length > 9) {
                formatted += '-' + val.substring(9, 11);
            }
        }

        if (value === '+') formatted = '+';
        if (value === '+7') formatted = '+7';

        return formatted;
    };

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPhone(formatPhoneInput(e.target.value));
        if (errors.phone) setErrors(prev => ({ ...prev, phone: undefined }));
    };

    const handleWhatsappChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setWhatsapp(formatPhoneInput(e.target.value));
    };

    const handleKaspiPhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setKaspiPhone(formatPhoneInput(e.target.value));
    };

    const sendToTelegram = async () => {
        if (!selectedProduct) return;

        const botToken = "8723068068:AAH4stf3wpKTitpXJ40JnJgVr5qZYOdKtKE";
        const chatId = "942356954";

        const now = new Date();
        const dateStr = now.toLocaleDateString("ru-RU");
        const timeStr = now.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });

        const currentSelection = activeSelections[selectedProduct.id];
        const colorName = selectedProduct.colors.find(c => c.id === currentSelection.colorId)?.name || "Не указан";
        const finalPrice = calculatePrice(selectedProduct.basePrice, selectedSize).toLocaleString("ru-RU");

        let message = `Новая заявка с сайта "Столярный Двор"

<b>Дата:</b> ${dateStr}
<b>Время:</b> ${timeStr}

<b>Изделие:</b> ${selectedProduct.name}
<b>Цвет:</b> ${colorName}
<b>Размер:</b> ${selectedSize}
<b>Количество:</b> ${quantity}
<b>Сумма:</b> ${finalPrice} ₸

<b>Имя клиента:</b> ${name}
<b>Телефон:</b> ${phone}
<b>WhatsApp:</b> ${whatsapp || 'Не указан'}
<b>Адрес доставки:</b> ${address}
<b>Комментарий:</b> ${comment || 'Нет'}
<b>Способ оплаты:</b> ${paymentMethod}`;

        if (paymentMethod === 'Счет') {
            message += `\n<b>Номер Kaspi:</b> ${kaspiPhone || 'Не указан'}`;
        }

        try {
            await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    chat_id: chatId,
                    text: message,
                    parse_mode: "HTML"
                })
            });
        } catch (error) {
            console.error("Ошибка при отправке в Telegram:", error);
        }
    };

    const handleCheckoutSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedProduct) return;

        const newErrors: { name?: string; phone?: string; address?: string } = {};

        if (name.trim().length < 2) {
            newErrors.name = "Имя должно содержать не менее 2 букв";
        }

        const phoneDigits = phone.replace(/\D/g, '');
        if (phoneDigits.length < 11) {
            newErrors.phone = "Введите корректный номер телефона";
        }

        if (address.trim().length === 0) {
            newErrors.address = "Введите адрес доставки";
        } else if (address.trim().length < 5) {
            newErrors.address = "Слишком короткий адрес";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});

        // Отправка данных в Telegram
        await sendToTelegram();

        const currentSelection = activeSelections[selectedProduct.id];
        const colorName = selectedProduct.colors.find(c => c.id === currentSelection.colorId)?.name || "Не указан";
        const finalPrice = calculatePrice(selectedProduct.basePrice, selectedSize).toLocaleString("ru-RU");

        const now = new Date();
        const dateStr = now.toLocaleDateString("ru-RU");
        const timeStr = now.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });

        // Открытие WhatsApp
        let whatsappMessage = `Новая заявка с сайта "Столярный Двор"\n\nДата: ${dateStr}\nВремя: ${timeStr}\n\nИзделие: ${selectedProduct.name}\nЦвет: ${colorName}\nРазмер: ${selectedSize}\nКоличество: ${quantity}\nСумма: ${finalPrice} ₸\n\nИмя клиента: ${name}\nТелефон: ${phone}\nWhatsApp: ${whatsapp || 'Не указан'}\nАдрес доставки: ${address}\nКомментарий: ${comment || 'Нет'}\nСпособ оплаты: ${paymentMethod}`;
        if (paymentMethod === 'Счет') {
            whatsappMessage += `\nНомер Kaspi: ${kaspiPhone || 'Не указан'}`;
        }
        const encodedMessage = encodeURIComponent(whatsappMessage);
        const whatsappUrl = `https://wa.me/77774754775?text=${encodedMessage}`;
        window.open(whatsappUrl, '_blank');

        // Сохранение заказа в localStorage
        const newOrder = {
            id: `ORD-${Date.now().toString().slice(-4)}`,
            client: name,
            phone: phone,
            whatsapp: whatsapp || '',
            item: selectedProduct.name,
            color: colorName,
            size: selectedSize,
            quantity: quantity,
            price: finalPrice,
            address: address,
            comment: comment || '',
            paymentMethod: paymentMethod,
            kaspiPhone: kaspiPhone || '',
            status: 'Новый',
            date: dateStr,
            time: timeStr,
            createdAt: new Date().toISOString()
        };

        const savedOrders = JSON.parse(localStorage.getItem('stolyarniy-dvor-orders') || '[]');
        localStorage.setItem('stolyarniy-dvor-orders', JSON.stringify([newOrder, ...savedOrders]));

        setIsSuccess(true);
    };

    const calculatePrice = (basePrice: number, size: string) => {
        if (size === 'M') return basePrice * 1.3;
        if (size === 'L') return basePrice * 1.6;
        return basePrice; // 'S'
    };

    const handleSizeSelect = (productId: string, sizeId: string) => {
        setActiveSelections(prev => ({
            ...prev,
            [productId]: { ...prev[productId], sizeId }
        }));
    };

    const handleColorSelect = (productId: string, colorId: string) => {
        setActiveSelections(prev => ({
            ...prev,
            [productId]: { ...prev[productId], colorId }
        }));
    };

    return (
        <section id="products" className="py-32 lg:py-48 px-6 bg-background text-foreground transition-colors duration-500 min-h-screen border-t border-border">
            <div className="max-w-6xl mx-auto w-full">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-sans font-light uppercase tracking-wide text-center mb-24 lg:mb-32">
                    {t.header.nav.flagships}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {products.map(product => {
                        const currentSelection = activeSelections[product.id];
                        const activeColor = product.colors.find(c => c.id === currentSelection.colorId) || product.colors[0];

                        return (
                            <div key={product.id} className="flex flex-col bg-background border-2 border-border p-6 rounded-none relative">
                                {/* Декоративные метки реза */}
                                <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-primary -translate-x-1/2 -translate-y-1/2 bg-background z-10"></div>
                                <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-primary translate-x-1/2 -translate-y-1/2 bg-background z-10"></div>
                                <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-primary -translate-x-1/2 translate-y-1/2 bg-background z-10"></div>
                                <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-primary translate-x-1/2 translate-y-1/2 bg-background z-10"></div>

                                {/* Изображение */}
                                <div className="h-80 w-full bg-secondary border border-border mb-6 relative overflow-hidden group">
                                    <Image
                                        src={activeColor.image}
                                        alt={product.name}
                                        fill
                                        style={{ objectFit: 'cover' }}
                                        className="transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute top-4 left-4 bg-background/90 px-3 py-1 border border-border">
                                        <span className="font-mono text-xs uppercase tracking-widest text-primary">[{product.id.toUpperCase()}]</span>
                                    </div>
                                </div>

                                {/* Заголовок и описание */}
                                <div className="mb-8 flex-grow">
                                    <h3 className="text-2xl font-mono font-bold uppercase tracking-widest mb-2 border-b border-border pb-4">
                                        {product.name}
                                    </h3>
                                    <p className="text-stone-500 font-mono text-sm mt-4">
                                        {product.description}
                                    </p>
                                </div>

                                {/* Цена и Кнопка */}
                                <div className="mt-auto border-t border-border pt-6 flex justify-end">
                                    <button
                                        onClick={() => handleOpenModal(product)}
                                        className="w-full bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-background px-8 py-4 font-mono uppercase tracking-widest font-bold transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,107,0,0.5)] shadow-[0_0_0_0_rgba(255,107,0,0)]"
                                    >
                                        [ ПОДРОБНЕЕ ]
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Quick View Modal */}
            {selectedProduct && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 md:p-8 lg:p-12" data-lenis-prevent="true">
                    {/* Background overlay */}
                    <div className="absolute inset-0" onClick={handleCloseModal}></div>

                    <div className="relative w-full max-w-6xl bg-[#1E1E1E] border border-neutral-700 shadow-2xl flex flex-col md:flex-row max-h-[90vh] overflow-hidden animate-in fade-in zoom-in-95 duration-300">
                        {/* Навигация модалки */}
                        <div className="absolute top-4 right-4 z-[60] flex gap-2">
                            {isCheckout && !isSuccess && (
                                <button
                                    onClick={() => setIsCheckout(false)}
                                    className="h-12 px-4 flex items-center justify-center bg-[#1E1E1E]/80 backdrop-blur-md border border-neutral-600 text-neutral-400 hover:text-white hover:border-neutral-400 font-mono text-sm transition-all"
                                >
                                    [ &lt;- НАЗАД ]
                                </button>
                            )}
                            <button
                                onClick={handleCloseModal}
                                className="w-12 h-12 flex items-center justify-center bg-[#1E1E1E]/80 backdrop-blur-md border border-neutral-600 text-neutral-400 hover:text-white hover:border-neutral-400 font-mono text-xl transition-all"
                                title="Закрыть"
                            >
                                [X]
                            </button>
                        </div>

                        {/* Левая колонка - Галерея */}
                        <div className="w-full md:w-1/2 flex flex-col p-4 md:p-6 border-b md:border-b-0 md:border-r border-neutral-700 bg-[#151515] overflow-y-auto" data-lenis-prevent="true">
                            <div className="relative w-full aspect-square mb-6 border border-neutral-700 bg-neutral-900 overflow-hidden shrink-0 group">
                                <Image
                                    src={activeImage}
                                    alt={selectedProduct.name}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                    className="transition-transform duration-700"
                                />
                                <div className="absolute top-4 left-4 bg-background/90 px-3 py-1 border border-border">
                                    <span className="font-mono text-xs uppercase tracking-widest text-[#E6D5B8]">[{selectedProduct.id.toUpperCase()}]</span>
                                </div>
                            </div>

                            {/* Миниатюры */}
                            <div className="flex flex-wrap gap-3 shrink-0">
                                {getProductImages(selectedProduct.id).map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setActiveImage(img)}
                                        className={`relative w-20 h-20 shrink-0 border transition-all duration-300 ${activeImage === img ? 'border-[#E6D5B8] opacity-100 shadow-[0_0_10px_rgba(230,213,184,0.2)]' : 'border-neutral-700 opacity-60 hover:opacity-100 hover:border-[#E6D5B8]'}`}
                                    >
                                        <Image
                                            src={img}
                                            alt={`Миниатюра ${idx + 1}`}
                                            fill
                                            style={{ objectFit: 'cover' }}
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Правая колонка - Контент */}
                        <div className="w-full md:w-1/2 flex flex-col p-4 md:p-10 overflow-y-auto" data-lenis-prevent="true">

                            {isSuccess ? (
                                /* Экран успеха */
                                <div className="flex-grow flex flex-col items-center justify-center text-center space-y-8 py-12 animate-in fade-in duration-500">
                                    <div className="w-20 h-20 border-2 border-green-500 rounded-full flex items-center justify-center text-green-500 text-4xl mb-6 shadow-[0_0_30px_rgba(34,197,94,0.2)]">
                                        ✓
                                    </div>
                                    <h3 className="text-3xl font-mono font-bold uppercase tracking-widest text-neutral-100">
                                        ЗАЯВКА ПРИНЯТА
                                    </h3>
                                    <p className="text-neutral-400 font-sans text-lg max-w-md mx-auto leading-relaxed border-t border-b border-neutral-800 py-6">
                                        ✅ Заявка отправлена в цех! Мастер скоро свяжется с вами для уточнения деталей.
                                    </p>
                                    <a
                                        href="https://wa.me/70000000000"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full max-w-sm mt-8 bg-transparent text-green-500 border-2 border-green-500 hover:bg-green-500 hover:text-black px-8 py-5 font-mono text-lg uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-3 shadow-[0_0_15px_rgba(34,197,94,0.15)]"
                                    >
                                        <span className="text-xl">📲</span> Написать в WhatsApp
                                    </a>
                                </div>
                            ) : isCheckout ? (
                                /* Экран оформления заказа (Quick Checkout) */
                                <div className="flex-grow flex flex-col h-full animate-in slide-in-from-right-4 duration-300">
                                    <h3 className="text-2xl md:text-3xl font-mono font-bold uppercase tracking-widest mb-8 text-neutral-100 border-b border-neutral-800 pb-6">
                                        ОФОРМЛЕНИЕ ЗАЯВКИ
                                    </h3>

                                    <div className="bg-neutral-900/50 p-6 border border-neutral-800 mb-8 font-mono">
                                        <div className="text-sm text-neutral-500 uppercase tracking-widest mb-4">Сводка заказа</div>
                                        <div className="text-lg text-[#E6D5B8] mb-2">{selectedProduct.name}</div>
                                        <ul className="text-sm text-neutral-400 space-y-2 mb-6">
                                            <li><span className="text-neutral-600">Размер:</span> {selectedSize}</li>
                                            <li><span className="text-neutral-600">Цвет:</span> {selectedProduct.colors.find(c => c.id === activeSelections[selectedProduct.id].colorId)?.name}</li>
                                        </ul>
                                        <div className="text-2xl text-white pt-4 border-t border-neutral-800 uppercase">
                                            Итого: {calculatePrice(selectedProduct.basePrice, selectedSize).toLocaleString("ru-RU")} ₸
                                        </div>
                                    </div>

                                    <form className="space-y-6 flex-grow" onSubmit={handleCheckoutSubmit}>
                                        <div className="flex flex-col gap-2">
                                            <label className="text-xs font-mono text-neutral-500 uppercase tracking-widest">Ваше имя</label>
                                            <input
                                                type="text"
                                                value={name}
                                                onChange={handleNameChange}
                                                className={`bg-transparent border p-4 text-white font-mono focus:outline-none transition-colors ${errors.name ? 'border-red-500 focus:border-red-500' : 'border-neutral-700 focus:border-[#E6D5B8]'}`}
                                                placeholder="Иван Иванов"
                                            />
                                            {errors.name && <span className="text-red-500 text-xs font-mono mt-1">{errors.name}</span>}
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <label className="text-xs font-mono text-neutral-500 uppercase tracking-widest">Ваш телефон</label>
                                            <input
                                                type="tel"
                                                value={phone}
                                                onChange={handlePhoneChange}
                                                className={`bg-transparent border p-4 text-white font-mono focus:outline-none transition-colors ${errors.phone ? 'border-red-500 focus:border-red-500' : 'border-neutral-700 focus:border-[#E6D5B8]'}`}
                                                placeholder="+7 (___) ___-__-__"
                                                maxLength={18}
                                            />
                                            {errors.phone && <span className="text-red-500 text-xs font-mono mt-1">{errors.phone}</span>}
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            <label className="text-xs font-mono text-neutral-500 uppercase tracking-widest">Адрес доставки</label>
                                            <textarea
                                                value={address}
                                                onChange={(e) => {
                                                    setAddress(e.target.value);
                                                    if (errors.address) setErrors(prev => ({ ...prev, address: undefined }));
                                                }}
                                                className={`bg-transparent border p-4 text-white font-mono focus:outline-none transition-colors resize-none ${errors.address ? 'border-red-500 focus:border-red-500' : 'border-neutral-700 focus:border-[#E6D5B8]'}`}
                                                placeholder="Введите адрес доставки"
                                                rows={2}
                                            />
                                            {errors.address && <span className="text-red-500 text-xs font-mono mt-1">{errors.address}</span>}
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            <label className="text-xs font-mono text-neutral-500 uppercase tracking-widest">WhatsApp</label>
                                            <input
                                                type="tel"
                                                value={whatsapp}
                                                onChange={handleWhatsappChange}
                                                className="bg-transparent border border-neutral-700 focus:border-[#E6D5B8] p-4 text-white font-mono focus:outline-none transition-colors"
                                                placeholder="+7 (___) ___-__-__ (необязательно)"
                                                maxLength={18}
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="flex flex-col gap-2">
                                                <label className="text-xs font-mono text-neutral-500 uppercase tracking-widest">Количество</label>
                                                <input
                                                    type="number"
                                                    min="1"
                                                    value={quantity}
                                                    onChange={(e) => setQuantity(Number(e.target.value))}
                                                    className="bg-transparent border border-neutral-700 focus:border-[#E6D5B8] p-4 text-white font-mono focus:outline-none transition-colors"
                                                />
                                            </div>
                                            <div className="flex flex-col gap-2">
                                                <label className="text-xs font-mono text-neutral-500 uppercase tracking-widest">Способ оплаты</label>
                                                <select
                                                    value={paymentMethod}
                                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                                    className="bg-neutral-900 border border-neutral-700 focus:border-[#E6D5B8] p-4 text-white font-mono focus:outline-none transition-colors appearance-none"
                                                >
                                                    <option value="Наличными">Наличными</option>
                                                    <option value="Счет">Выставление счета</option>
                                                </select>
                                            </div>
                                        </div>

                                        {paymentMethod === 'Счет' && (
                                            <div className="flex flex-col gap-2">
                                                <label className="text-xs font-mono text-neutral-500 uppercase tracking-widest">Номер Kaspi для выставления счета</label>
                                                <input
                                                    type="tel"
                                                    value={kaspiPhone}
                                                    onChange={handleKaspiPhoneChange}
                                                    className="bg-transparent border border-neutral-700 focus:border-[#E6D5B8] p-4 text-white font-mono focus:outline-none transition-colors"
                                                    placeholder="Введите номер Kaspi (например, +7 (___) ___-__-__)"
                                                    maxLength={18}
                                                />
                                            </div>
                                        )}

                                        <div className="flex flex-col gap-2">
                                            <label className="text-xs font-mono text-neutral-500 uppercase tracking-widest">Комментарий к заказу</label>
                                            <textarea
                                                value={comment}
                                                onChange={(e) => setComment(e.target.value)}
                                                className="bg-transparent border border-neutral-700 focus:border-[#E6D5B8] p-4 text-white font-mono focus:outline-none transition-colors resize-none"
                                                placeholder="Любые пожелания..."
                                                rows={2}
                                            />
                                        </div>

                                        <div className="pt-8 mt-auto flex flex-col gap-4">
                                            <button
                                                type="submit"
                                                className="w-full max-w-full box-border bg-[#E6D5B8] text-black border-2 border-[#E6D5B8] hover:bg-transparent hover:text-[#E6D5B8] px-4 py-4 font-mono text-sm md:text-base uppercase tracking-widest font-bold transition-colors shadow-[0_0_20px_rgba(230,213,184,0.15)] flex items-center justify-center text-center"
                                            >
                                                [ ПОДТВЕРДИТЬ ЗАКАЗ ]
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setIsCheckout(false)}
                                                className="w-full max-w-full box-border bg-transparent text-neutral-500 hover:text-white px-4 py-3 font-sans text-xs md:text-sm tracking-widest transition-colors flex items-center justify-center gap-2 text-center"
                                            >
                                                &larr; Назад к выбору параметров
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            ) : (
                                /* Стандартный экран товара (Product Details) */
                                <>
                                    <div className="flex-grow space-y-8">
                                        <div>
                                            <h3 className="text-3xl md:text-4xl font-mono font-bold uppercase tracking-widest mb-6 text-neutral-100 drop-shadow-md">
                                                {selectedProduct.name}
                                            </h3>
                                            <p className="text-[#E6D5B8] font-sans text-sm md:text-base leading-relaxed mb-6 tracking-wide">
                                                Эксклюзивная ручная работа. Каждое изделие создается индивидуально в нашем цеху из отборного массива и премиальной смолы с неповторимым рисунком.
                                            </p>
                                            <p className="text-neutral-400 font-mono text-sm leading-relaxed">
                                                {selectedProduct.description}
                                            </p>
                                        </div>

                                        <div className="space-y-8 pt-8 border-t border-neutral-800">
                                            {/* ГАБАРИТЫ */}
                                            <div>
                                                <div className="text-xs font-mono text-neutral-500 uppercase tracking-widest mb-4">
                                                    РАЗМЕР ИЗДЕЛИЯ
                                                </div>
                                                <div className="flex gap-4">
                                                    {selectedProduct.sizes.map(sizeObj => {
                                                        const size = sizeObj.id; // 'S', 'M', or 'L'
                                                        const isActive = size === selectedSize;
                                                        return (
                                                            <button
                                                                key={size}
                                                                onClick={() => setSelectedSize(size)}
                                                                className={`w-14 h-14 flex flex-col items-center justify-center font-mono text-lg border transition-all duration-300 ${isActive
                                                                    ? 'bg-[#E6D5B8] text-black border-[#E6D5B8] shadow-sm shadow-[#E6D5B8]/30'
                                                                    : 'border-neutral-700 text-neutral-400 hover:border-neutral-500 hover:text-white'
                                                                    }`}
                                                            >
                                                                {size}
                                                            </button>
                                                        )
                                                    })}
                                                </div>
                                            </div>

                                            {/* ЦВЕТОВОЕ ИСПОЛНЕНИЕ */}
                                            <div>
                                                <div className="text-xs font-mono text-neutral-500 uppercase tracking-widest mb-4">
                                                    ЦВЕТОВОЕ ИСПОЛНЕНИЕ
                                                </div>
                                                <div className="flex flex-wrap gap-4 items-center">
                                                    {selectedProduct.colors.map(color => {
                                                        const isActive = color.id === activeSelections[selectedProduct.id].colorId;
                                                        return (
                                                            <button
                                                                key={color.id}
                                                                onClick={() => handleColorSelect(selectedProduct.id, color.id)}
                                                                className={`relative w-10 h-10 border transition-all duration-300 ${isActive
                                                                    ? 'border-[#E6D5B8] shadow-sm shadow-[#E6D5B8]/30 z-10'
                                                                    : 'border-neutral-700 hover:border-neutral-500 hover:scale-105'
                                                                    }`}
                                                                title={color.name}
                                                            >
                                                                <span className={`absolute inset-1 border border-black/50 ${color.colorClass}`}></span>
                                                            </button>
                                                        )
                                                    })}
                                                    <span className="text-sm font-mono text-neutral-300 ml-2">
                                                        {selectedProduct.colors.find(c => c.id === activeSelections[selectedProduct.id].colorId)?.name}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Цена и Кнопки CTA */}
                                    <div className="mt-10 border border-neutral-700 p-6 md:p-8 flex flex-col gap-6 bg-[#1A1A1A] relative overflow-hidden">
                                        {/* Декоративные метки реза */}
                                        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#E6D5B8]"></div>
                                        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#E6D5B8]"></div>
                                        <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#E6D5B8]"></div>
                                        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#E6D5B8]"></div>

                                        <div className="flex flex-col">
                                            <span className="text-xs font-mono text-[#E6D5B8]/60 uppercase tracking-widest mb-2">
                                                ИТОГОВАЯ СТОИМОСТЬ
                                            </span>
                                            <div className="text-4xl md:text-5xl font-mono font-bold text-[#E6D5B8] uppercase tracking-tighter">
                                                {calculatePrice(selectedProduct.basePrice, selectedSize).toLocaleString("ru-RU")} ₸
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-4 mt-6">
                                            <button
                                                onClick={() => setIsCheckout(true)}
                                                className="w-full max-w-full box-border bg-[#E6D5B8] text-black border-2 border-[#E6D5B8] hover:bg-transparent hover:text-[#E6D5B8] px-4 py-4 font-mono text-sm md:text-base uppercase tracking-widest font-bold transition-colors shadow-[0_0_20px_rgba(230,213,184,0.15)] flex items-center justify-center text-center"
                                            >
                                                [ ЗАКАЗАТЬ ]
                                            </button>
                                            <a
                                                href="https://wa.me/70000000000"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-full max-w-full box-border bg-transparent text-neutral-400 border border-neutral-700 hover:border-neutral-500 hover:text-white px-4 py-4 font-sans text-xs md:text-sm uppercase tracking-widest transition-colors flex items-center justify-center gap-2 md:gap-3 text-center"
                                            >
                                                <span className="text-base md:text-lg">📲</span> Задать вопрос
                                            </a>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
