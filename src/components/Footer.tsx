"use client";

import Link from "next/link";
import { Instagram, MapPin, Phone, Mail, Clock, MessageSquare } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

export default function Footer() {
    const { t } = useI18n();
    return (
        <footer className="bg-background text-foreground py-10 lg:py-14 px-6 border-t border-border transition-colors duration-500">
            <div className="max-w-7xl mx-auto w-full">

                {/* Основная сетка подвала */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 mb-10 lg:mb-12">

                    {/* Колонка 1: Брендинг */}
                    <div className="flex flex-col">
                        <div className="text-2xl font-mono font-bold tracking-tight text-primary uppercase leading-none mb-3 border border-primary px-3 py-1 w-max">
                            {t.footer.brand}
                        </div>
                        <p className="text-foreground/60 text-sm leading-relaxed max-w-xs">
                            {t.footer.desc}
                        </p>
                    </div>

                    {/* Колонка 2: Навигация */}
                    <div className="flex flex-col">
                        <h4 className="text-foreground font-mono font-bold uppercase tracking-widest text-sm mb-4 border-b border-border pb-2">
                            {t.footer.navTitle}
                        </h4>
                        <ul className="flex flex-col gap-3 text-sm font-medium">
                            <li>
                                <Link href="/#products" className="text-foreground/70 hover:text-primary transition-colors">
                                    {t.header.nav.flagships}
                                </Link>
                            </li>
                            <li>
                                <Link href="/#process" className="text-foreground/70 hover:text-primary transition-colors">
                                    {t.process.badge}
                                </Link>
                            </li>
                            <li>
                                <Link href="/#faq" className="text-foreground/70 hover:text-primary transition-colors">
                                    {t.faq.badge}
                                </Link>
                            </li>
                            <li>
                                <Link href="/#about" className="text-foreground/70 hover:text-primary transition-colors">
                                    {t.founderSection?.subtitle || "О мастерской"}
                                </Link>
                            </li>
                            <li>
                                <Link href="/contacts" className="text-foreground/70 hover:text-primary transition-colors">
                                    {t.header.nav.contacts}
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Колонка 3: Контакты */}
                    <div className="flex flex-col space-y-3 text-sm">
                        <h4 className="text-foreground font-mono font-bold uppercase tracking-widest text-sm mb-3 border-b border-border pb-2">
                            {t.footer.contactsTitle}
                        </h4>
                        <div className="flex items-start gap-3">
                            <MapPin className="w-4 h-4 text-foreground/50 shrink-0 mt-0.5" />
                            <span className="text-foreground/70">г. Астана, ул. Производственная, 12<br /><span className="text-foreground/50 text-xs">Посещение производства по записи</span></span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Phone className="w-4 h-4 text-foreground/50 shrink-0" />
                            <a href="tel:+77001234567" className="text-foreground/70 hover:text-primary transition-colors">
                                +7 (700) 123-45-67
                            </a>
                        </div>
                        <div className="flex items-center gap-3">
                            <Mail className="w-4 h-4 text-foreground/50 shrink-0" />
                            <a href="mailto:info@stolyarniydvor.kz" className="text-foreground/70 hover:text-primary transition-colors">
                                info@stolyarniydvor.kz
                            </a>
                        </div>
                        <div className="flex items-center gap-3">
                            <Clock className="w-4 h-4 text-foreground/50 shrink-0" />
                            <span className="text-foreground/70">Пн-Пт: 09:00 - 18:00</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <MessageSquare className="w-4 h-4 text-foreground/50 shrink-0" />
                            <a href="https://wa.me/77001234567" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors text-primary font-bold">
                                {t.footer.whatsappChat}
                            </a>
                        </div>
                    </div>

                    {/* Колонка 4: Соцсети */}
                    <div className="flex flex-col">
                        <h4 className="text-foreground font-mono font-bold uppercase tracking-widest text-sm mb-4 border-b border-border pb-2">
                            {t.footer.socialTitle}
                        </h4>
                        <div className="flex gap-3">
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-none border border-border flex items-center justify-center hover:bg-primary/10 hover:border-primary hover:text-primary transition-all">
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-none border border-border flex items-center justify-center hover:bg-primary/10 hover:border-primary hover:text-primary transition-all font-mono font-bold text-sm">
                                TT
                            </a>
                        </div>
                    </div>

                </div>

                {/* Нижняя часть (Копирайт) */}
                <div className="pt-6 border-t border-border flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-foreground/40">
                    <p>
                        {t.footer.rights}
                    </p>
                    <div className="flex gap-6">
                        <Link href="#" className="hover:text-foreground/70 transition-colors">
                            Политика конфиденциальности
                        </Link>
                        <Link href="#" className="hover:text-foreground/70 transition-colors">
                            Публичная оферта
                        </Link>
                    </div>
                </div>

            </div>
        </footer>
    );
}
