'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminDashboard() {
    const [isManualModalOpen, setIsManualModalOpen] = useState(false);

    // Data States
    const [orders, setOrders] = useState<any[]>([]);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const loaded = JSON.parse(localStorage.getItem('stolyarniy-dvor-orders') || '[]');
        setOrders(loaded);
    }, []);

    // Form States
    const [clientName, setClientName] = useState('');
    const [phone, setPhone] = useState('');
    const [whatsapp, setWhatsapp] = useState('');
    const [item, setItem] = useState('');
    const [color, setColor] = useState('');
    const [size, setSize] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [price, setPrice] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('Наличными');
    const [kaspiPhone, setKaspiPhone] = useState('');
    const [address, setAddress] = useState('');
    const [comment, setComment] = useState('');
    const [status, setStatus] = useState('Новый');

    const handleCreateOrder = (e: React.FormEvent) => {
        e.preventDefault();

        const now = new Date();
        const dateStr = now.toLocaleDateString("ru-RU");
        const timeStr = now.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });

        const newOrder = {
            id: `ORD-${Date.now().toString().slice(-4)}`,
            client: clientName,
            phone: phone,
            whatsapp: whatsapp || '',
            item: item,
            color: color || '-',
            size: size || '-',
            quantity: quantity,
            price: price,
            address: address || '-',
            comment: comment || '',
            paymentMethod: paymentMethod,
            kaspiPhone: kaspiPhone || '',
            status: status,
            date: dateStr,
            time: timeStr,
            createdAt: now.toISOString()
        };

        const savedOrders = JSON.parse(localStorage.getItem('stolyarniy-dvor-orders') || '[]');
        const updatedList = [newOrder, ...savedOrders];
        localStorage.setItem('stolyarniy-dvor-orders', JSON.stringify(updatedList));
        setOrders(updatedList);

        // Reset and close
        setClientName(''); setPhone(''); setWhatsapp(''); setItem(''); setColor('');
        setSize(''); setQuantity(1); setPrice(''); setPaymentMethod('Наличными');
        setKaspiPhone(''); setAddress(''); setComment(''); setStatus('Новый');
        setIsManualModalOpen(false);

        alert('Заказ успешно создан!');
    };

    const getProcessedWhatsApp = (phoneStr: string) => {
        if (!phoneStr) return '';
        let cleaned = phoneStr.replace(/\D/g, '');
        if (cleaned.startsWith('8')) cleaned = '7' + cleaned.substring(1);
        return cleaned;
    };

    return (
        <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans flex flex-col md:flex-row">
            {/* Navigation (Sidebar) */}
            <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-neutral-800 bg-neutral-900/50 p-6 flex flex-col shrink-0">
                <div className="mb-12">
                    <Link href="/" className="inline-block">
                        <h1 className="text-xl font-bold tracking-widest uppercase border-b-2 border-neutral-100 pb-2 inline-block">
                            СТОЛЯРНЫЙ ДВОР
                        </h1>
                    </Link>
                    <div className="text-xs text-neutral-500 mt-2 font-mono tracking-wider">ADMIN_PANEL v1.0.0</div>
                </div>

                <nav className="flex flex-col space-y-4 flex-grow">
                    <Link href="/admin" className="px-4 py-3 border border-neutral-600 bg-neutral-800 text-neutral-100 font-bold tracking-wide hover:bg-neutral-700 transition-colors uppercase">
                        [ ГЛАВНАЯ ]
                    </Link>
                    <Link href="/admin/orders" className="px-4 py-3 border border-neutral-800 text-neutral-500 font-bold tracking-wide hover:border-neutral-600 hover:text-neutral-200 transition-colors uppercase">
                        [ ЗАКАЗЫ ]
                    </Link>
                </nav>

                <div className="mt-8 pt-8 border-t border-neutral-800 self-start w-full hidden md:block">
                    <div className="text-xs text-neutral-500 mb-2 font-bold tracking-wider">ПОЛЬЗОВАТЕЛЬ</div>
                    <div className="font-mono text-sm border-l-2 border-neutral-500 pl-3 py-1">admin@stolyardvor.kz</div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-6 md:p-10 lg:p-12 overflow-x-hidden">
                <header className="mb-10">
                    <h2 className="text-2xl font-bold uppercase tracking-wider text-neutral-100">
                        ОПЕРАТИВНАЯ СВОДКА
                    </h2>
                    <div className="h-px bg-neutral-800 w-full mt-4"></div>
                </header>

                {/* SECTION 5: МИНИ СТАТИСТИКА */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="border border-neutral-700 bg-neutral-900/30 p-6 flex flex-col">
                        <h3 className="text-xs md:text-sm font-bold text-neutral-400 tracking-widest mb-6 uppercase">СЕГОДНЯ: НОВЫЕ ЗАЯВКИ</h3>
                        <div className="text-4xl lg:text-5xl font-mono text-orange-400 mt-auto">
                            {mounted ? orders.filter(o => o.status === 'Новый' || o.status === 'НОВЫЙ' || !o.status).length : 0}
                        </div>
                    </div>
                    <div className="border border-neutral-700 bg-neutral-900/30 p-6 flex flex-col">
                        <h3 className="text-xs md:text-sm font-bold text-neutral-400 tracking-widest mb-6 uppercase">В РАБОТЕ</h3>
                        <div className="text-4xl lg:text-5xl font-mono text-blue-400 mt-auto">
                            {mounted ? orders.filter(o => o.status === 'Подтвержден' || o.status === 'В работе' || o.status === 'В ПРОИЗВОДСТВЕ').length : 0}
                        </div>
                    </div>
                    <div className="border border-neutral-700 bg-neutral-900/30 p-6 flex flex-col">
                        <h3 className="text-xs md:text-sm font-bold text-neutral-400 tracking-widest mb-6 uppercase">ГОТОВО</h3>
                        <div className="text-4xl lg:text-5xl font-mono text-green-400 mt-auto">
                            {mounted ? orders.filter(o => o.status === 'Готов' || o.status === 'ГОТОВ').length : 0}
                        </div>
                    </div>
                </div>

                {/* Main Dashboard Layout (2 Columns) */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column */}
                    <div className="lg:col-span-2 space-y-10">

                        {/* SECTION 1: НОВЫЕ ЗАЯВКИ С САЙТА */}
                        <section>
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-bold uppercase tracking-wider text-neutral-300 flex items-center">
                                    <span className="w-2 h-2 bg-orange-500 mr-3 block"></span>
                                    НОВЫЕ ЗАЯВКИ С САЙТА
                                </h3>
                            </div>
                            <div className="space-y-4">
                                {mounted && orders.filter(o => o.status === 'Новый' || o.status === 'НОВЫЙ' || !o.status).slice(0, 5).map((order) => (
                                    <div key={order.id} className="border border-neutral-700 bg-[#1E1E1E] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors hover:bg-neutral-800">
                                        <div>
                                            <div className="font-bold text-neutral-200 text-lg mb-1">{order.client || order.customerName}</div>
                                            <div className="text-neutral-400 text-sm">{order.item || order.productName}</div>
                                            <div className="text-neutral-500 font-mono text-xs mt-2">{order.date || (order.createdAt && new Date(order.createdAt).toLocaleDateString("ru-RU")) || ''} {order.time || ''}</div>
                                        </div>
                                        <div className="flex flex-col md:items-end gap-3">
                                            <span className="inline-block px-2 py-1 text-xs font-bold border border-orange-500 text-orange-500 uppercase tracking-wider self-start md:self-auto">{order.status || 'Новый'}</span>
                                            <div className="flex items-center gap-2">
                                                <Link href="/admin/orders" className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-bold tracking-widest uppercase transition-colors border border-neutral-700 text-center">
                                                    [ ОТКРЫТЬ ]
                                                </Link>
                                                <a href={`https://wa.me/${getProcessedWhatsApp(order.whatsapp || order.phone)}`} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-green-900/30 hover:bg-green-900/50 text-green-500 border border-green-900 hover:border-green-700 text-xs font-bold tracking-widest uppercase transition-colors text-center whitespace-nowrap">
                                                    [ WHATSAPP ]
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {mounted && orders.filter(o => o.status === 'Новый' || o.status === 'НОВЫЙ' || !o.status).length === 0 && (
                                    <div className="text-neutral-500 text-sm font-mono p-5 border border-dashed border-neutral-800">
                                        Нет новых заявок
                                    </div>
                                )}
                            </div>
                        </section>

                        {/* SECTION 3: ЗАКАЗЫ В РАБОТЕ */}
                        <section>
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-bold uppercase tracking-wider text-neutral-300 flex items-center">
                                    <span className="w-2 h-2 bg-blue-500 mr-3 block"></span>
                                    ЗАКАЗЫ В РАБОТЕ
                                </h3>
                            </div>
                            <div className="space-y-4">
                                {mounted && orders.filter(o => o.status === 'Подтвержден' || o.status === 'В работе' || o.status === 'В ПРОИЗВОДСТВЕ').map((order) => (
                                    <div key={order.id} className="border border-neutral-700 bg-[#1E1E1E] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors hover:bg-neutral-800">
                                        <div>
                                            <div className="text-neutral-300 font-bold">{order.item || order.productName}</div>
                                            <div className="text-neutral-500 text-sm">{order.client || order.customerName}</div>
                                        </div>
                                        <div className="flex flex-col md:items-end gap-3">
                                            <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">{order.status}</span>
                                            <div className="flex items-center gap-2">
                                                <Link href="/admin/orders" className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-bold tracking-widest uppercase transition-colors border border-neutral-700 text-center">
                                                    [ ОТКРЫТЬ ]
                                                </Link>
                                                <a href={`https://wa.me/${getProcessedWhatsApp(order.whatsapp || order.phone)}`} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-green-900/30 hover:bg-green-900/50 text-green-500 border border-green-900 hover:border-green-700 text-xs font-bold tracking-widest uppercase transition-colors text-center whitespace-nowrap">
                                                    [ WHATSAPP ]
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {mounted && orders.filter(o => o.status === 'Подтвержден' || o.status === 'В работе' || o.status === 'В ПРОИЗВОДСТВЕ').length === 0 && (
                                    <div className="text-neutral-500 text-sm font-mono p-5 border border-dashed border-neutral-800">
                                        Нет заказов в работе
                                    </div>
                                )}
                            </div>
                        </section>

                        {/* SECTION 4: ГОТОВЫ К ВЫДАЧЕ */}
                        <section>
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-bold uppercase tracking-wider text-neutral-300 flex items-center">
                                    <span className="w-2 h-2 bg-green-500 mr-3 block"></span>
                                    ГОТОВЫ К ВЫДАЧЕ
                                </h3>
                            </div>
                            <div className="space-y-4">
                                {mounted && orders.filter(o => o.status === 'Готов' || o.status === 'ГОТОВ').map((order) => (
                                    <div key={order.id} className="border border-neutral-700 bg-[#1E1E1E] p-4 flex items-center justify-between transition-colors hover:bg-neutral-800">
                                        <div>
                                            <div className="text-neutral-300 font-bold">{order.item || order.productName}</div>
                                            <div className="text-neutral-500 text-sm">{order.client || order.customerName}</div>
                                            <div className="text-neutral-600 font-mono text-xs mt-1">{order.date || (order.createdAt && new Date(order.createdAt).toLocaleDateString("ru-RU")) || ''}</div>
                                        </div>
                                        <div>
                                            <a href={`https://wa.me/${getProcessedWhatsApp(order.whatsapp || order.phone)}`} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-green-900/30 hover:bg-green-900/50 text-green-500 border border-green-900 hover:border-green-700 text-xs font-bold tracking-widest uppercase transition-colors whitespace-nowrap">
                                                [ WHATSAPP ]
                                            </a>
                                        </div>
                                    </div>
                                ))}
                                {mounted && orders.filter(o => o.status === 'Готов' || o.status === 'ГОТОВ').length === 0 && (
                                    <div className="text-neutral-500 text-sm font-mono p-5 border border-dashed border-neutral-800">
                                        Нет готовых заказов
                                    </div>
                                )}
                            </div>
                        </section>

                    </div>

                    {/* Right Column (Widgets) */}
                    <div className="space-y-8">

                        {/* SECTION 2: БЫСТРЫЕ ДЕЙСТВИЯ */}
                        <div className="border border-neutral-700 bg-[#1E1E1E] flex flex-col">
                            <h3 className="text-sm font-mono font-bold uppercase tracking-widest text-[#E5E5E5] border-b border-neutral-700 p-5 bg-neutral-900/50">
                                БЫСТРЫЕ ДЕЙСТВИЯ
                            </h3>
                            <div className="p-5 flex flex-col space-y-3">
                                <button
                                    onClick={() => setIsManualModalOpen(true)}
                                    className="w-full text-left px-5 py-4 border border-neutral-700 bg-transparent text-[#D4D4D4] font-mono text-xs font-bold tracking-widest uppercase hover:border-neutral-400 hover:text-neutral-100 transition-colors whitespace-nowrap"
                                >
                                    [ + НОВЫЙ ЗАКАЗ ВРУЧНУЮ ]
                                </button>
                                <Link href="/admin/orders" className="w-full inline-block text-left px-5 py-4 border border-neutral-700 bg-transparent text-[#D4D4D4] font-mono text-xs font-bold tracking-widest uppercase hover:border-neutral-400 hover:text-neutral-100 transition-colors whitespace-nowrap">
                                    [ ОТКРЫТЬ ВСЕ ЗАЯВКИ ]
                                </Link>
                                <button className="w-full text-left px-5 py-4 border border-neutral-700 bg-transparent text-[#D4D4D4] font-mono text-xs font-bold tracking-widest uppercase hover:border-neutral-400 hover:text-neutral-100 transition-colors whitespace-nowrap opacity-50 cursor-not-allowed">
                                    [ 🧮 КАЛЬКУЛЯТОР СМЕТЫ ]
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </main>

            {/* Manual Order Creation Modal */}
            {
                isManualModalOpen && (
                    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
                        <div className="w-full max-w-2xl bg-neutral-950 border-l border-neutral-700 h-full shadow-2xl overflow-y-auto flex flex-col animate-slide-in-right">
                            <div className="p-6 border-b border-neutral-800 flex items-center justify-between sticky top-0 bg-neutral-950 z-10">
                                <h3 className="text-lg font-bold uppercase tracking-wider text-neutral-100 font-mono">
                                    СОЗДАТЬ ЗАКАЗ ВРУЧНУЮ
                                </h3>
                                <button
                                    onClick={() => setIsManualModalOpen(false)}
                                    className="text-neutral-500 hover:text-neutral-100 font-mono text-xl transition-colors"
                                    title="Закрыть"
                                >
                                    [X]
                                </button>
                            </div>

                            <div className="p-6 flex-1">
                                <form className="space-y-6 flex flex-col h-full" onSubmit={handleCreateOrder}>

                                    <div className="space-y-6 font-mono">

                                        {/* Section 1: КЛИЕНТ */}
                                        <div className="border border-neutral-800 bg-neutral-900/40 p-5 rounded-none space-y-4">
                                            <h4 className="text-xs font-bold text-neutral-500 uppercase tracking-widest border-b border-neutral-800 pb-2">КЛИЕНТ</h4>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                                <div className="flex flex-col">
                                                    <label className="text-neutral-500 text-xs mb-1">ИМЯ КЛИЕНТА *</label>
                                                    <input required type="text" value={clientName} onChange={e => setClientName(e.target.value)} className="bg-neutral-950 border border-neutral-700 text-neutral-200 p-3 focus:outline-none focus:border-[#E6D5B8] transition-colors" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <label className="text-neutral-500 text-xs mb-1">ТЕЛЕФОН *</label>
                                                    <input required type="text" value={phone} onChange={e => setPhone(e.target.value)} className="bg-neutral-950 border border-neutral-700 text-neutral-200 p-3 focus:outline-none focus:border-[#E6D5B8] transition-colors" />
                                                </div>
                                                <div className="flex flex-col md:col-span-2">
                                                    <label className="text-neutral-500 text-xs mb-1">WHATSAPP</label>
                                                    <input type="text" value={whatsapp} onChange={e => setWhatsapp(e.target.value)} className="bg-neutral-950 border border-neutral-700 text-neutral-200 p-3 focus:outline-none focus:border-[#E6D5B8] transition-colors" placeholder="+7 (___) ___-__-__ (необязательно)" />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Section 2: ЗАКАЗ */}
                                        <div className="border border-neutral-800 bg-neutral-900/40 p-5 rounded-none space-y-4">
                                            <h4 className="text-xs font-bold text-neutral-500 uppercase tracking-widest border-b border-neutral-800 pb-2">ЗАКАЗ</h4>
                                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                                                <div className="flex flex-col md:col-span-3">
                                                    <label className="text-neutral-500 text-xs mb-1">ИЗДЕЛИЕ *</label>
                                                    <input required type="text" value={item} onChange={e => setItem(e.target.value)} className="bg-neutral-950 border border-neutral-700 text-neutral-200 p-3 focus:outline-none focus:border-[#E6D5B8] transition-colors" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <label className="text-neutral-500 text-xs mb-1">ЦВЕТ</label>
                                                    <input type="text" value={color} onChange={e => setColor(e.target.value)} className="bg-neutral-950 border border-neutral-700 text-neutral-200 p-3 focus:outline-none focus:border-[#E6D5B8] transition-colors" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <label className="text-neutral-500 text-xs mb-1">РАЗМЕР</label>
                                                    <input type="text" value={size} onChange={e => setSize(e.target.value)} className="bg-neutral-950 border border-neutral-700 text-neutral-200 p-3 focus:outline-none focus:border-[#E6D5B8] transition-colors" />
                                                </div>
                                                <div className="flex flex-col md:col-span-1">
                                                    <label className="text-neutral-500 text-xs mb-1">КОЛИЧЕСТВО *</label>
                                                    <input required type="number" min="1" value={quantity} onChange={e => setQuantity(Number(e.target.value))} className="bg-neutral-950 border border-neutral-700 text-neutral-200 p-3 focus:outline-none focus:border-[#E6D5B8] transition-colors" />
                                                </div>
                                                <div className="flex flex-col md:col-span-3 pt-2">
                                                    <label className="text-neutral-500 text-xs mb-1">ОБЩАЯ СУММА (в тенге) *</label>
                                                    <input required type="text" value={price} onChange={e => setPrice(e.target.value)} className="bg-neutral-950 border border-neutral-700 text-[#E6D5B8] text-lg p-3 focus:outline-none focus:border-[#E6D5B8] transition-colors font-bold" placeholder="Например: 120 000" />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Section 3: ОПЛАТА И ДОСТАВКА */}
                                        <div className="border border-neutral-800 bg-neutral-900/40 p-5 rounded-none space-y-4">
                                            <h4 className="text-xs font-bold text-neutral-500 uppercase tracking-widest border-b border-neutral-800 pb-2">ОПЛАТА И ДОСТАВКА</h4>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                                <div className="flex flex-col">
                                                    <label className="text-neutral-500 text-xs mb-1">СПОСОБ ОПЛАТЫ *</label>
                                                    <select value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)} className="bg-neutral-950 border border-neutral-700 text-neutral-200 p-3 focus:outline-none focus:border-[#E6D5B8] transition-colors cursor-pointer appearance-none">
                                                        <option value="Наличными">Наличными</option>
                                                        <option value="Счет">Выставление счета</option>
                                                    </select>
                                                </div>
                                                {paymentMethod === 'Счет' && (
                                                    <div className="flex flex-col animate-in fade-in duration-300">
                                                        <label className="text-neutral-500 text-xs mb-1">НОМЕР KASPI ДЛЯ ВЫСТАВЛЕНИЯ СЧЕТА</label>
                                                        <input type="text" value={kaspiPhone} onChange={e => setKaspiPhone(e.target.value)} className="bg-neutral-950 border border-neutral-700 text-neutral-200 p-3 focus:outline-none focus:border-[#E6D5B8] transition-colors" />
                                                    </div>
                                                )}
                                                <div className="flex flex-col md:col-span-2">
                                                    <label className="text-neutral-500 text-xs mb-1">АДРЕС ДОСТАВКИ</label>
                                                    <textarea rows={2} value={address} onChange={e => setAddress(e.target.value)} className="bg-neutral-950 border border-neutral-700 text-neutral-200 p-3 focus:outline-none focus:border-[#E6D5B8] transition-colors resize-none"></textarea>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Section 4: ДОПОЛНИТЕЛЬНО */}
                                        <div className="border border-neutral-800 bg-neutral-900/40 p-5 rounded-none space-y-4">
                                            <h4 className="text-xs font-bold text-neutral-500 uppercase tracking-widest border-b border-neutral-800 pb-2">ДОПОЛНИТЕЛЬНО</h4>
                                            <div className="grid grid-cols-1 gap-4 text-sm">
                                                <div className="flex flex-col">
                                                    <label className="text-neutral-500 text-xs mb-1">КОММЕНТАРИЙ КЛИЕНТА</label>
                                                    <textarea rows={2} value={comment} onChange={e => setComment(e.target.value)} className="bg-neutral-950 border border-neutral-700 text-neutral-200 p-3 focus:outline-none focus:border-[#E6D5B8] transition-colors resize-none"></textarea>
                                                </div>

                                                <div className="flex flex-col mt-2">
                                                    <label className="text-neutral-500 text-xs mb-1 text-[#E6D5B8]">СТАТУС СОЗДАВАЕМОЙ ЗАЯВКИ *</label>
                                                    <select value={status} onChange={e => setStatus(e.target.value)} className="bg-neutral-950 border border-neutral-700 text-neutral-200 p-3 focus:outline-none focus:border-[#E6D5B8] transition-colors cursor-pointer uppercase">
                                                        <option value="Новый">Новый</option>
                                                        <option value="Подтвержден">Подтвержден</option>
                                                        <option value="В работе">В работе</option>
                                                        <option value="Готов">Готов</option>
                                                        <option value="Завершен">Завершен</option>
                                                        <option value="Отменен">Отменен</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>

                                    </div>

                                    <div className="mt-8 pt-4 sticky bottom-0 bg-neutral-950 pb-6 z-10 w-full relative">
                                        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neutral-700 to-transparent"></div>
                                        <button
                                            type="submit"
                                            className="w-full py-4 border border-[#E6D5B8] bg-[#E6D5B8] text-black font-bold tracking-widest uppercase hover:bg-transparent hover:text-[#E6D5B8] transition-colors font-mono"
                                        >
                                            [ СОЗДАТЬ ЗАКАЗ ВРУЧНУЮ ]
                                        </button>
                                    </div>

                                </form>
                            </div>
                        </div>
                    </div>
                )
            }
        </div>
    );
}
