"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useI18n } from "@/i18n/I18nProvider";
import { Phone, MapPin, Instagram, Clock } from "lucide-react";

export default function ContactsPage() {
    const { t } = useI18n();

    return (
        <div className="flex flex-col min-h-screen">
            <Header />

            <main className="flex-1 flex flex-col w-full bg-background transition-colors duration-500 pt-32 pb-24 px-6 border-b border-border">
                <div className="max-w-6xl mx-auto w-full">
                    {/* Header of the page */}
                    <h1 className="text-4xl md:text-5xl lg:text-5xl font-sans font-light uppercase tracking-wide text-foreground mb-16 border-b-2 border-primary pb-6 inline-block">
                        {t.footer.page.title}
                    </h1>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

                        {/* Info Column */}
                        <div className="flex flex-col space-y-12">
                            {/* Schedule */}
                            <div className="flex items-start gap-4 p-6 border-2 border-border rounded-none bg-background relative group">
                                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary translate-x-1/2 translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                                <Clock className="w-8 h-8 text-primary shrink-0" strokeWidth={1.5} />
                                <div>
                                    <h3 className="text-sm font-mono text-stone-500 uppercase tracking-widest mb-2">
                                        {t.footer.page.schedule}
                                    </h3>
                                    <p className="text-xl md:text-2xl font-mono font-bold text-foreground uppercase tracking-wide">
                                        {t.footer.page.scheduleValue}
                                    </p>
                                </div>
                            </div>

                            {/* Phone & WhatsApp */}
                            <div className="flex flex-col gap-6 p-6 border-2 border-border rounded-none bg-background relative group">
                                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-primary translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-primary -translate-x-1/2 translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                                <div className="flex items-start gap-4 mb-4">
                                    <Phone className="w-8 h-8 text-primary shrink-0" strokeWidth={1.5} />
                                    <div>
                                        <h3 className="text-sm font-mono text-stone-500 uppercase tracking-widest mb-2">
                                            {t.footer.page.phone}
                                        </h3>
                                        <a href="tel:+77001234567" className="text-2xl md:text-3xl font-mono font-bold text-foreground hover:text-primary transition-colors block">
                                            +7 (700) 123-45-67
                                        </a>
                                    </div>
                                </div>

                                <a
                                    href="https://wa.me/77001234567"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-background px-8 py-4 font-mono uppercase tracking-widest font-bold transition-all duration-300 text-center shadow-[0_0_0_0_rgba(255,107,0,0)] hover:shadow-[0_0_15px_rgba(255,107,0,0.5)]"
                                >
                                    {t.footer.page.whatsapp}
                                </a>
                            </div>

                            {/* Socials & Address */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="p-6 border-2 border-border rounded-none bg-background flex flex-col justify-between group relative">
                                    <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <h3 className="text-sm font-mono text-stone-500 uppercase tracking-widest mb-6">
                                        {t.footer.page.socials}
                                    </h3>
                                    <div className="flex gap-4">
                                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-none border-2 border-border flex items-center justify-center hover:bg-primary/10 hover:border-primary hover:text-primary transition-all">
                                            <Instagram className="w-6 h-6" />
                                        </a>
                                        <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-none border-2 border-border flex items-center justify-center hover:bg-primary/10 hover:border-primary hover:text-primary transition-all font-mono font-bold text-lg">
                                            TT
                                        </a>
                                    </div>
                                </div>

                                <div className="p-6 border-2 border-border rounded-none bg-background flex flex-col justify-between group relative">
                                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary translate-x-1/2 translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <div className="flex items-start gap-4">
                                        <MapPin className="w-6 h-6 text-primary shrink-0 mt-1" strokeWidth={1.5} />
                                        <div>
                                            <h3 className="text-sm font-mono text-stone-500 uppercase tracking-widest mb-2">
                                                Адрес
                                            </h3>
                                            <p className="font-mono text-foreground font-bold">
                                                {t.footer.page.address}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Map Column */}
                        <div className="w-full h-[500px] lg:h-full min-h-[500px] border-2 border-border p-2 bg-secondary relative group">
                            {/* Метки реза для карты */}
                            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary -translate-x-1/2 -translate-y-1/2 bg-background z-10"></div>
                            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary translate-x-1/2 -translate-y-1/2 bg-background z-10"></div>
                            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary -translate-x-1/2 translate-y-1/2 bg-background z-10"></div>
                            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary translate-x-1/2 translate-y-1/2 bg-background z-10"></div>

                            <div className="absolute top-4 left-4 bg-background px-3 py-1 border border-border z-10 pointer-events-none">
                                <span className="font-mono text-xs uppercase tracking-widest text-primary">[ LOCATION_DATA ]</span>
                            </div>

                            <iframe
                                src="https://yandex.ru/map-widget/v1/?text=%D0%90%D1%81%D1%82%D0%B0%D0%BD%D0%B0%2C+%D1%83%D0%BB%D0%B8%D1%86%D0%B0+%D0%91%D0%B0%D1%80%D1%88%D1%8B%D0%BD%2C+26"
                                className="w-full h-full border-2 border-border filter grayscale contrast-125 transition-all duration-500 hover:filter-none"
                                frameBorder="0"
                                allowFullScreen={true}
                                style={{ position: "relative" }}
                            ></iframe>
                        </div>

                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
