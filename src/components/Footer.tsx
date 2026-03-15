"use client";

import Link from "next/link";
import { Instagram, MapPin, Phone, Mail, Clock, MessageSquare } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

export default function Footer() {
    const { t } = useI18n();
    return (
        <footer className="bg-background text-foreground py-32 lg:py-48 px-6 border-t border-border transition-colors duration-500">
            <div className="max-w-7xl mx-auto w-full">

                {/* Основная сетка подвала */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-32 lg:mb-40">

                    {/* Колонка 1: Брендинг */}
                    <div className="flex flex-col">
                        <div className="text-2xl font-mono font-bold tracking-tight text-primary uppercase leading-none mb-4 border border-primary px-3 py-1 w-max">
                            {t.footer.brand}
                        </div>
                        <p className="text-stone-500 text-sm leading-relaxed max-w-xs">
                            {t.footer.desc}
                        </p>
                    </div>

                    {/* Колонка 2: Навигация */}
                    <div className="flex flex-col">
                        <h4 className="text-foreground font-mono font-bold uppercase tracking-widest text-sm mb-6 border-b border-border pb-2">
                            {t.footer.navTitle}
                        </h4>
                        <ul className="flex flex-col gap-4 text-sm font-medium">
                            <li>
                                <Link href="/#products" className="hover:text-primary transition-colors">
                                    {t.header.nav.flagships}
                                </Link>
                            </li>
                            <li>
                                <Link href="#process" className="hover:text-primary transition-colors">
                                    {t.process.badge}
                                </Link>
                            </li>
                            <li>
                                <Link href="#faq" className="hover:text-primary transition-colors">
                                    {t.faq.badge}
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Колонка 3: Контакты */}
                    <div className="flex flex-col space-y-4 text-sm">
                        <h4 className="text-foreground font-mono font-bold uppercase tracking-widest text-sm mb-4 border-b border-border pb-2">
                            {t.footer.contactsTitle}
                        </h4>
                        <div className="flex items-start gap-3">
                            <MapPin className="w-5 h-5 text-stone-500 shrink-0 mt-0.5" />
                            <span>г. Астана, ул. Производственная, 12<br /><span className="text-stone-500 text-xs">Посещение производства по записи</span></span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Phone className="w-5 h-5 text-stone-500 shrink-0" />
                            <a href="tel:+77001234567" className="hover:text-primary transition-colors">
                                +7 (700) 123-45-67
                            </a>
                        </div>
                        <div className="flex items-center gap-3">
                            <Mail className="w-5 h-5 text-stone-500 shrink-0" />
                            <a href="mailto:info@stolyarniydvor.kz" className="hover:text-primary transition-colors">
                                info@stolyarniydvor.kz
                            </a>
                        </div>
                        <div className="flex items-center gap-3">
                            <Clock className="w-5 h-5 text-stone-500 shrink-0" />
                            <span>Пн-Пт: 09:00 - 18:00</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <MessageSquare className="w-5 h-5 text-stone-500 shrink-0" />
                            <a href="https://wa.me/77001234567" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors text-primary font-bold">
                                {t.footer.whatsappChat}
                            </a>
                        </div>
                    </div>

                    {/* Колонка 4: Соцсети */}
                    <div className="flex flex-col">
                        <h4 className="text-foreground font-mono font-bold uppercase tracking-widest text-sm mb-6 border-b border-border pb-2">
                            {t.footer.socialTitle}
                        </h4>
                        <div className="flex gap-4">
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-none border border-border flex items-center justify-center hover:bg-primary/10 hover:border-primary hover:text-primary transition-all">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-none border border-border flex items-center justify-center hover:bg-primary/10 hover:border-primary hover:text-primary transition-all font-mono font-bold">
                                TT
                            </a>
                        </div>
                    </div>

                </div>

                {/* Нижняя часть (Копирайт) */}
                <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-stone-500">
                    <p>
                        {t.footer.rights}
                    </p>
                    <div className="flex gap-6">
                        <Link href="#" className="hover:text-stone-300 transition-colors">
                            Политика конфиденциальности
                        </Link>
                        <Link href="#" className="hover:text-stone-300 transition-colors">
                            Публичная оферта
                        </Link>
                    </div>
                </div>

            </div>
        </footer>
    );
}
