"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useI18n } from "@/i18n/I18nProvider";
import { DraftingCompass, Microscope, Zap, Paperclip } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CustomOrderPage() {
    const { t } = useI18n();
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Форма стейты
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [comment, setComment] = useState('');
    const [files, setFiles] = useState<File[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Блокировка скролла при открытом модальном окне
    useEffect(() => {
        if (isModalOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isModalOpen]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const selectedFiles = Array.from(e.target.files);
            if (selectedFiles.length > 10) {
                alert('Можно прикрепить максимум 10 файлов');
                setFiles(selectedFiles.slice(0, 10));
            } else {
                setFiles(selectedFiles);
            }
        }
    };

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.replace(/[^a-zA-Zа-яА-ЯёЁ\s]/g, '');
        setName(val);
    };

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let val = e.target.value.replace(/\D/g, '');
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

        if (e.target.value === '+') formatted = '+';
        if (e.target.value === '+7') formatted = '+7';

        setPhone(formatted);
    };

    const isFormValid = name.trim().length >= 2 && phone.replace(/\D/g, '').length === 11;

    const sendToTelegram = async () => {
        const BOT_TOKEN = "8723068068:AAH4stf3wpKTitpXJ40JnJgVr5qZYOdKtKE";
        const CHAT_ID = "942356954";

        const messageText = '🛠 Новый индивидуальный заказ!\n\n👤 Имя: ' + name + '\n📞 Телефон: ' + phone + (comment.trim() ? '\n💬 Комментарий: ' + comment.trim() : '');

        try {
            if (files.length > 0) {
                // СЦЕНАРИЙ А (Пользователь прикрепил файлы)
                const formData = new FormData();
                formData.append("chat_id", CHAT_ID);

                const media = files.map((file, index) => ({
                    type: 'document',
                    media: 'attach://file' + index,
                    parse_mode: 'HTML',
                    caption: index === 0 ? messageText : ''
                }));

                formData.append("media", JSON.stringify(media));

                files.forEach((file, index) => {
                    formData.append('file' + index, file);
                });

                const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMediaGroup`, {
                    method: "POST",
                    body: formData,
                });

                const data = await response.json();

                if (!response.ok) {
                    console.error("Telegram API Error Data:", data);
                    alert('Ошибка от Telegram: ' + data.description);
                    return false;
                }
            } else {
                // СЦЕНАРИЙ Б (Пользователь НЕ прикрепил файл)
                const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        chat_id: CHAT_ID,
                        text: messageText,
                        parse_mode: "HTML"
                    })
                });

                const data = await response.json();

                if (!response.ok) {
                    console.error("Telegram API Error Data:", data);
                    alert('Ошибка от Telegram: ' + data.description);
                    return false;
                }
            }
            return true;
        } catch (error: any) {
            console.error("Сетевая ошибка:", error);
            alert('Сетевая ошибка: ' + error.message);
            return false;
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!isFormValid) return;

        setIsLoading(true);

        const success = await sendToTelegram();

        setIsLoading(false);

        if (success) {
            setIsSuccess(true);

            // Очищаем форму
            setName('');
            setPhone('');
            setComment('');
            setFiles([]);

            // Сбрасываем сообщение об успехе и закрываем модалку через 3 секунды
            setTimeout(() => {
                setIsSuccess(false);
                setIsModalOpen(false);
            }, 3000);
        }
    };

    return (
        <div className="flex flex-col min-h-screen">
            <Header />

            <main className="flex-1 flex flex-col w-full bg-background transition-colors duration-500 pt-32 pb-24 px-6 border-b border-border">
                <div className="max-w-6xl mx-auto w-full">

                    {/* Page Header */}
                    <div className="mb-20 text-center relative">
                        <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-primary -translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-primary translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-primary -translate-x-1/2 translate-y-1/2"></div>
                        <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-primary translate-x-1/2 translate-y-1/2"></div>

                        <div className="bg-secondary border-2 border-border p-12 lg:p-20 relative overflow-hidden">
                            {/* Ambient overlay */}
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,107,0,0.05)_0%,transparent_70%)]"></div>

                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-sans font-light uppercase tracking-tight leading-tight text-foreground relative z-10 mb-6">
                                {t.services.custom.title}
                            </h1>
                            <p className="text-stone-400 font-mono text-lg max-w-2xl mx-auto relative z-10">
                                {t.services.custom.desc}
                            </p>
                        </div>
                    </div>

                    {/* Stats & Philosophy Block */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center mb-24">
                        <div className="border-2 border-border p-8 bg-background relative group">
                            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary translate-x-1/2 translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                            <h2 className="text-2xl font-sans font-light uppercase tracking-widest text-primary mb-6 border-b border-primary/30 pb-4 inline-block">
                                {t.philosophy.title} {t.philosophy.titleHighlight}
                            </h2>
                            <p className="text-stone-400 leading-relaxed font-mono text-sm mb-4">
                                {t.philosophy.text1}
                            </p>
                            <p className="text-stone-400 leading-relaxed font-mono text-sm">
                                {t.philosophy.text2}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="flex flex-col items-center justify-center p-8 border-2 border-border bg-secondary text-center relative">
                                <span className="absolute top-2 left-2 text-[10px] font-mono text-stone-600">[EXT_EXP]</span>
                                <div className="text-5xl font-mono font-bold text-foreground mb-2">
                                    {t.philosophy.stats.experience_value}
                                </div>
                                <div className="text-xs font-mono uppercase tracking-widest text-primary">
                                    {t.philosophy.stats.experience_label}
                                </div>
                            </div>
                            <div className="flex flex-col items-center justify-center p-8 border-2 border-border bg-secondary text-center relative">
                                <span className="absolute top-2 left-2 text-[10px] font-mono text-stone-600">[PRJ_DONE]</span>
                                <div className="text-5xl font-mono font-bold text-foreground mb-2">
                                    {t.philosophy.stats.projects_value}
                                </div>
                                <div className="text-xs font-mono uppercase tracking-widest text-primary">
                                    {t.philosophy.stats.projects_label}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* CTA Section */}
                    <div className="flex flex-col md:flex-row items-center justify-between border-2 border-border p-8 lg:p-12 relative bg-secondary overflow-hidden">
                        <div className="absolute right-0 top-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>

                        <div className="flex flex-col mb-8 md:mb-0 relative z-10 w-full md:w-1/2">
                            <h3 className="text-2xl lg:text-3xl font-sans font-light uppercase tracking-wide text-foreground mb-4">
                                {t.ctaSection.title} <span className="text-primary">{t.ctaSection.titleHighlight}</span>
                            </h3>
                            <p className="text-stone-400 font-mono text-sm max-w-md">
                                {t.ctaSection.desc}
                            </p>
                        </div>

                        <div className="relative z-10 w-full md:w-auto">
                            <button
                                id="openRequestBtn"
                                onClick={() => setIsModalOpen(true)}
                                className="inline-block w-full md:w-auto text-center bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-background px-8 py-5 font-mono uppercase tracking-widest font-bold transition-all duration-300 shadow-[0_0_0_0_rgba(255,107,0,0)] hover:shadow-[0_0_15px_rgba(255,107,0,0.5)]"
                            >
                                {t.ctaSection.button}
                            </button>
                        </div>
                    </div>

                </div>
            </main>

            {/* Модальное окно (Industrial Blueprint) */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8" id="requestModal" style={{ display: 'flex' }}>
                        {/* Затемненный фон */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-background/90 backdrop-blur-sm cursor-pointer"
                        ></motion.div>

                        {/* Само модальное окно */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            className="relative w-full max-w-2xl bg-secondary border-2 border-border p-8 md:p-12 shadow-[0_0_50px_rgba(255,107,0,0.1)] z-10"
                        >
                            {/* Индустриальные углы */}
                            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary -translate-x-1/2 -translate-y-1/2 bg-background z-10"></div>
                            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary translate-x-1/2 -translate-y-1/2 bg-background z-10"></div>
                            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary -translate-x-1/2 translate-y-1/2 bg-background z-10"></div>
                            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary translate-x-1/2 translate-y-1/2 bg-background z-10"></div>

                            {/* Кнопка закрытия [ X ] */}
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="absolute top-6 right-6 font-mono text-xl font-bold tracking-widest text-stone-500 hover:text-primary transition-colors bg-transparent border-none cursor-pointer"
                                aria-label="Close modal"
                            >
                                [ X ]
                            </button>

                            {/* Контент формы */}
                            <div className="flex flex-col gap-6 pt-2">
                                <h3 className="text-xl md:text-2xl font-sans font-light uppercase tracking-widest text-foreground border-b border-border pb-4">
                                    <span className="text-primary mr-3 opacity-90">{"//"}</span>
                                    {t.ctaSection.modalTitleCustom}
                                </h3>

                                <form className="flex flex-col gap-6 mt-4" onSubmit={handleSubmit}>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Name input */}
                                        <div className="relative group">
                                            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                                            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary translate-x-1/2 translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                                            <input
                                                type="text"
                                                value={name}
                                                onChange={handleNameChange}
                                                placeholder={t.ctaSection.namePlaceholder}
                                                className="w-full bg-background border border-border px-4 py-4 font-mono text-foreground placeholder:text-stone-600 focus:outline-none focus:border-primary transition-colors"
                                                required
                                            />
                                        </div>

                                        {/* Phone input */}
                                        <div className="relative group">
                                            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                                            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary translate-x-1/2 translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                                            <input
                                                type="tel"
                                                value={phone}
                                                onChange={handlePhoneChange}
                                                maxLength={18}
                                                placeholder={t.ctaSection.phonePlaceholder}
                                                className="w-full bg-background border border-border px-4 py-4 font-mono text-foreground placeholder:text-stone-600 focus:outline-none focus:border-primary transition-colors"
                                                required
                                            />
                                        </div>
                                    </div>

                                    {/* Comment textarea */}
                                    <div className="relative group">
                                        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                                        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary translate-x-1/2 translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                                        <textarea
                                            value={comment}
                                            onChange={(e) => setComment(e.target.value)}
                                            placeholder="Опишите вашу идею, пожелания по размерам или материалам... (необязательно)"
                                            className="w-full bg-background border border-border px-4 py-4 font-mono text-foreground placeholder:text-stone-600 focus:outline-none focus:border-primary transition-colors resize-none min-h-[120px]"
                                        />
                                    </div>

                                    {/* File upload */}
                                    <div className="relative group cursor-pointer w-full border-2 border-dashed border-border hover:border-primary/50 bg-background/50 hover:bg-background transition-all p-8 flex flex-col items-center justify-center gap-4">
                                        <input
                                            type="file"
                                            multiple
                                            onChange={handleFileChange}
                                            accept="image/*,.pdf,.doc,.docx"
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                            title=""
                                        />
                                        <Paperclip className="w-8 h-8 text-stone-500 group-hover:text-primary transition-colors duration-300" strokeWidth={1.5} />
                                        <div className="font-mono text-sm text-stone-500 group-hover:text-primary transition-colors uppercase tracking-widest text-center flex flex-col items-center gap-2">
                                            {files.length > 0 ? (
                                                <>
                                                    <span className="text-primary font-bold">Выбрано файлов: {files.length} из 10</span>
                                                    {files.length <= 3 && (
                                                        <span className="text-xs text-stone-600 truncate max-w-[200px]">
                                                            {files.map(f => f.name).join(', ')}
                                                        </span>
                                                    )}
                                                </>
                                            ) : (
                                                <span>{t.ctaSection.attachText}</span>
                                            )}
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isLoading || !isFormValid || isSuccess}
                                        className={`w-full bg-primary/10 border-2 border-primary text-primary px-8 py-5 font-mono uppercase tracking-widest font-bold transition-all duration-300 mt-4 ${(isLoading || !isFormValid || isSuccess)
                                            ? 'opacity-50 cursor-not-allowed bg-transparent'
                                            : 'hover:bg-primary hover:text-background shadow-[0_0_0_0_rgba(255,107,0,0)] hover:shadow-[0_0_15px_rgba(255,107,0,0.5)]'
                                            }`}
                                    >
                                        {isSuccess ? "Успешно отправлено!" : isLoading ? "Отправка..." : t.ctaSection.modalTitleCustom}
                                    </button>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <Footer />
        </div>
    );
}
