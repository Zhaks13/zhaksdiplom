'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

type OrderTab = 'all';

export type OrderStatus = 'Новый' | 'Подтвержден' | 'В работе' | 'Готов' | 'Завершен' | 'Отменен';

export interface Order {
    id: string;
    client: string;
    phone: string;
    whatsapp: string;
    item: string;
    color: string;
    size: string;
    quantity: number;
    price: string;
    address: string;
    comment: string;
    paymentMethod: string;
    kaspiPhone?: string;
    status: OrderStatus;
    date: string;
    time: string;
    createdAt?: string;
}

export default function OrdersPage() {
    const [activeTab, setActiveTab] = useState<OrderTab>('all');
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('stolyarniy-dvor-orders');
        if (saved) {
            try {
                setOrders(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse orders from localStorage", e);
            }
        }
        setIsLoaded(true);
    }, []);

    const handleOpenModal = (order: Order) => {
        setSelectedOrder(order);
    };

    const handleCloseModal = () => {
        setSelectedOrder(null);
    };

    const handleStatusChange = (newStatus: OrderStatus) => {
        if (!selectedOrder) return;

        const updatedOrders = orders.map(o =>
            o.id === selectedOrder.id ? { ...o, status: newStatus } : o
        );

        setOrders(updatedOrders);
        setSelectedOrder({ ...selectedOrder, status: newStatus });
        localStorage.setItem('stolyarniy-dvor-orders', JSON.stringify(updatedOrders));
    };

    const getProcessedWhatsApp = (wa: string | undefined, fallbackPhone: string) => {
        const raw = wa || fallbackPhone || '';
        let digits = raw.replace(/\D/g, '');
        if (digits.startsWith('8')) digits = '7' + digits.substring(1);
        return digits;
    };

    const handleOpenWhatsApp = (order: Order) => {
        const num = getProcessedWhatsApp(order.whatsapp, order.phone);
        if (num) {
            window.open(`https://wa.me/${num}`, '_blank');
        } else {
            alert('Номер телефона не указан');
        }
    };

    const handleCopyWhatsApp = (order: Order) => {
        const num = getProcessedWhatsApp(order.whatsapp, order.phone);
        if (num) {
            navigator.clipboard.writeText(num);
            alert('Номер скопирован: ' + num);
        } else {
            alert('Номер телефона не указан');
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'Новый':
                return <span className="inline-block px-2 py-1 text-xs font-bold border border-yellow-500 text-yellow-500 whitespace-nowrap uppercase tracking-wider">{status}</span>;
            case 'В работе':
                return <span className="inline-block px-2 py-1 text-xs font-bold border border-blue-500 text-blue-500 whitespace-nowrap uppercase tracking-wider">{status}</span>;
            case 'Подтвержден':
            case 'Готов':
                return <span className="inline-block px-2 py-1 text-xs font-bold border border-green-500 text-green-500 whitespace-nowrap uppercase tracking-wider">{status}</span>;
            case 'Завершен':
                return <span className="inline-block px-2 py-1 text-xs font-bold border border-neutral-400 bg-neutral-800 text-neutral-400 whitespace-nowrap uppercase tracking-wider">{status}</span>;
            case 'Отменен':
                return <span className="inline-block px-2 py-1 text-xs font-bold border border-red-500 text-red-500 whitespace-nowrap uppercase tracking-wider">{status}</span>;
            default:
                return <span className="inline-block px-2 py-1 text-xs font-bold border border-neutral-500 text-neutral-500 whitespace-nowrap uppercase tracking-wider">{status}</span>;
        }
    };

    return (
        <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans flex flex-col md:flex-row relative">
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
                    <Link href="/admin" className="px-4 py-3 border border-neutral-800 text-neutral-500 font-bold tracking-wide hover:border-neutral-600 hover:text-neutral-200 transition-colors uppercase">
                        [ СВОДКА ]
                    </Link>
                    <Link href="/admin/orders" className="px-4 py-3 border border-neutral-600 bg-neutral-800 text-neutral-100 font-bold tracking-wide hover:bg-neutral-700 transition-colors uppercase">
                        [ ЗАКАЗЫ ]
                    </Link>
                    <Link href="/admin#clients-section" className="px-4 py-3 border border-neutral-800 text-neutral-500 font-bold tracking-wide hover:border-neutral-600 hover:text-neutral-200 transition-colors uppercase">
                        [ КЛИЕНТЫ ]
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
                        УПРАВЛЕНИЕ ЗАКАЗАМИ
                    </h2>
                    <div className="h-px bg-neutral-800 w-full mt-4"></div>
                </header>

                {/* Tabs */}
                <div className="flex space-x-4 mb-8 overflow-x-auto pb-2">
                    <button
                        onClick={() => setActiveTab('all')}
                        className={`px-6 py-3 font-bold tracking-wider uppercase transition-colors border whitespace-nowrap ${activeTab === 'all'
                            ? 'border-neutral-400 bg-neutral-800 text-neutral-100'
                            : 'border-neutral-800 text-neutral-500 hover:border-neutral-600 hover:text-neutral-300'
                            }`}
                    >
                        [ ВСЕ ЗАЯВКИ ]
                    </button>
                </div>

                {/* Table Section */}
                <section>
                    <div className="border border-neutral-700 bg-[#1E1E1E] overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[900px]">
                            <thead>
                                <tr className="border-b border-neutral-700 bg-neutral-900/50 text-xs font-bold text-neutral-400 tracking-wider">
                                    <th className="p-5 uppercase whitespace-nowrap w-24 font-mono">ID / ДАТА</th>
                                    <th className="p-5 uppercase">КЛИЕНТ</th>
                                    <th className="p-5 uppercase whitespace-nowrap">КОНТАКТЫ</th>
                                    <th className="p-5 uppercase">ИЗДЕЛИЕ</th>
                                    <th className="p-5 uppercase whitespace-nowrap">ОПЛАТА</th>
                                    <th className="p-5 uppercase w-48 text-center">СТАТУС</th>
                                    <th className="p-5 uppercase w-36 text-center">ДЕЙСТВИЕ</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm divide-y divide-neutral-800">
                                {!isLoaded ? (
                                    <tr>
                                        <td colSpan={7} className="p-10 text-center text-neutral-500 tracking-widest uppercase font-mono">
                                            ЗАГРУЗКА...
                                        </td>
                                    </tr>
                                ) : orders.length === 0 ? (
                                    <tr>
                                        <td colSpan={7} className="p-10 text-center text-neutral-500 tracking-widest uppercase font-mono">
                                            ЗАЯВОК ПОКА НЕТ
                                        </td>
                                    </tr>
                                ) : (
                                    orders.map((order) => (
                                        <tr key={order.id} className="hover:bg-neutral-800/40 transition-colors group">
                                            <td className="p-5 font-mono text-neutral-400 group-hover:text-neutral-200 transition-colors whitespace-nowrap">
                                                {order.id}<br />
                                                <span className="text-xs text-neutral-500">{order.date} {order.time}</span>
                                            </td>
                                            <td className="p-5 font-bold text-neutral-200 tracking-wide">{order.client}</td>
                                            <td className="p-5 font-mono text-neutral-400 whitespace-nowrap">
                                                {order.phone}<br />
                                                {order.whatsapp && <span className="text-xs text-green-500">WA: {order.whatsapp}</span>}
                                            </td>
                                            <td className="p-5 text-neutral-400">
                                                <span className="text-neutral-200">{order.item}</span><br />
                                                <span className="text-xs text-neutral-500">{order.color} • Размер {order.size} • {order.quantity} шт.</span>
                                            </td>
                                            <td className="p-5 text-neutral-400 whitespace-nowrap">
                                                <span className="text-neutral-200">{order.price} ₸</span><br />
                                                <span className="text-xs text-neutral-500">{order.paymentMethod}</span>
                                            </td>
                                            <td className="p-5 text-center">{getStatusBadge(order.status)}</td>
                                            <td className="p-5 text-center">
                                                <button
                                                    onClick={() => handleOpenModal(order)}
                                                    className="px-4 py-2 border border-neutral-500 text-neutral-300 font-mono text-xs uppercase hover:bg-neutral-800 hover:text-white transition-colors tracking-widest whitespace-nowrap"
                                                >
                                                    [ ОБРАБОТАТЬ ]
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>

            {/* Modal / Sidebar Panel */}
            {selectedOrder && (
                <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
                    <div className="w-full max-w-lg bg-neutral-950 border-l border-neutral-700 h-full shadow-2xl overflow-y-auto flex flex-col animate-slide-in-right">
                        <div className="p-6 border-b border-neutral-800 flex items-center justify-between sticky top-0 bg-neutral-950 z-10">
                            <h3 className="text-lg font-bold uppercase tracking-wider text-neutral-100 font-mono">
                                ОБРАБОТКА ЗАКАЗА: {selectedOrder.id}
                            </h3>
                            <button
                                onClick={handleCloseModal}
                                className="text-neutral-500 hover:text-neutral-100 font-mono text-xl transition-colors"
                                title="Закрыть"
                            >
                                [X]
                            </button>
                        </div>

                        <div className="p-6 flex-1">
                            <form className="space-y-6 flex flex-col h-full" onSubmit={(e) => { e.preventDefault(); handleCloseModal(); }}>

                                <div className="space-y-6">
                                    {/* Section 1: КЛИЕНТ */}
                                    <div className="border border-neutral-800 bg-neutral-900/40 p-5 rounded-none">
                                        <h4 className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-4 border-b border-neutral-800 pb-2">КЛИЕНТ</h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-sm">
                                            <div className="flex flex-col justify-center">
                                                <span className="text-neutral-500 text-xs mb-1">ИМЯ КЛИЕНТА:</span>
                                                <span className="text-neutral-200">{selectedOrder.client}</span>
                                            </div>
                                            <div className="flex flex-col justify-center">
                                                <span className="text-neutral-500 text-xs mb-1">ТЕЛЕФОН:</span>
                                                <span className="text-neutral-200">{selectedOrder.phone}</span>
                                            </div>
                                            <div className="flex flex-col md:col-span-2 mt-2">
                                                <span className="text-neutral-500 text-xs mb-2">WHATSAPP:</span>
                                                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                                                    <span className="text-neutral-200">{selectedOrder.whatsapp || 'Не указан'}</span>
                                                    <div className="flex gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() => handleOpenWhatsApp(selectedOrder)}
                                                            className="px-3 py-2 bg-green-600/20 text-green-500 border border-green-600/30 hover:bg-green-600 hover:text-white transition-colors text-xs uppercase tracking-widest flex items-center justify-center min-w-[140px]"
                                                        >
                                                            Открыть WhatsApp
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => handleCopyWhatsApp(selectedOrder)}
                                                            className="px-3 py-2 bg-neutral-800 text-neutral-400 border border-neutral-700 hover:bg-neutral-700 hover:text-white transition-colors text-xs uppercase tracking-widest flex items-center justify-center min-w-[140px]"
                                                        >
                                                            Скопировать номер
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Section 2: ЗАКАЗ */}
                                    <div className="border border-neutral-800 bg-neutral-900/40 p-5 rounded-none">
                                        <h4 className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-4 border-b border-neutral-800 pb-2">ЗАКАЗ</h4>
                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 font-mono text-sm">
                                            <div className="flex flex-col md:col-span-3">
                                                <span className="text-neutral-500 text-xs mb-1">ИЗДЕЛИЕ:</span>
                                                <span className="text-neutral-200 font-bold">{selectedOrder.item}</span>
                                            </div>

                                            <div className="flex flex-col">
                                                <span className="text-neutral-500 text-xs mb-1">ЦВЕТ:</span>
                                                <span className="text-neutral-200">{selectedOrder.color}</span>
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-neutral-500 text-xs mb-1">РАЗМЕР:</span>
                                                <span className="text-neutral-200">{selectedOrder.size}</span>
                                            </div>
                                            <div className="flex flex-col col-span-2 md:col-span-1">
                                                <span className="text-neutral-500 text-xs mb-1">КОЛИЧЕСТВО:</span>
                                                <span className="text-neutral-200">{selectedOrder.quantity} шт.</span>
                                            </div>

                                            <div className="flex flex-col col-span-2 md:col-span-3 mt-2 pt-3 border-t border-neutral-800/50">
                                                <span className="text-neutral-500 text-xs mb-1">ОБЩАЯ СУММА:</span>
                                                <span className="text-[#E6D5B8] text-lg font-bold">{selectedOrder.price} ₸</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Section 3: ОПЛАТА И ДОСТАВКА */}
                                    <div className="border border-neutral-800 bg-neutral-900/40 p-5 rounded-none">
                                        <h4 className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-4 border-b border-neutral-800 pb-2">ОПЛАТА И ДОСТАВКА</h4>
                                        <div className="space-y-4 font-mono text-sm">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div className="flex flex-col">
                                                    <span className="text-neutral-500 text-xs mb-1">СПОСОБ ОПЛАТЫ:</span>
                                                    <span className="text-neutral-200">{selectedOrder.paymentMethod}</span>
                                                </div>
                                                {selectedOrder.paymentMethod === 'Счет' && (
                                                    <div className="flex flex-col">
                                                        <span className="text-neutral-500 text-xs mb-1">НОМЕР KASPI:</span>
                                                        <span className="text-neutral-200">{selectedOrder.kaspiPhone || 'Не указан'}</span>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-neutral-500 text-xs mb-1">АДРЕС ДОСТАВКИ:</span>
                                                <span className="text-neutral-200 leading-relaxed">{selectedOrder.address}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Section 4: СЛУЖЕБНАЯ ИНФОРМАЦИЯ */}
                                    <div className="border border-neutral-800 bg-neutral-900/40 p-5 rounded-none flex flex-col gap-4">
                                        <h4 className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-2 border-b border-neutral-800 pb-2">СЛУЖЕБНАЯ ИНФОРМАЦИЯ</h4>

                                        <div className="grid grid-cols-2 gap-4 font-mono text-sm">
                                            <div className="flex flex-col">
                                                <span className="text-neutral-500 text-xs mb-1">ID ЗАКАЗА:</span>
                                                <span className="text-neutral-200">{selectedOrder.id}</span>
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-neutral-500 text-xs mb-1">ДАТА И ВРЕМЯ ЗАЯВКИ:</span>
                                                <span className="text-neutral-200">{selectedOrder.date} {selectedOrder.time}</span>
                                            </div>
                                        </div>

                                        <div className="flex flex-col font-mono text-sm mt-2">
                                            <span className="text-neutral-500 text-xs mb-1">КОММЕНТАРИЙ КЛИЕНТА:</span>
                                            <span className="text-neutral-400 italic p-3 bg-neutral-950 border border-neutral-800">{selectedOrder.comment || 'Нет комментариев'}</span>
                                        </div>

                                        <div className="flex flex-col mt-4">
                                            <label className="text-xs font-bold text-neutral-400 mb-2 uppercase tracking-wide">СТАТУС ЗАЯВКИ (<span className="text-[#E6D5B8]">*</span>)</label>
                                            <select
                                                value={selectedOrder.status}
                                                onChange={(e) => handleStatusChange(e.target.value as OrderStatus)}
                                                className="bg-neutral-950 border border-neutral-700 text-neutral-200 text-sm p-4 focus:outline-none focus:border-[#E6D5B8] font-mono transition-colors uppercase cursor-pointer"
                                            >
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

                                <div className="mt-6 pt-4 sticky bottom-0 bg-neutral-950 pb-6 z-10 w-full relative">
                                    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neutral-700 to-transparent"></div>
                                    <button
                                        type="submit"
                                        className="w-full py-4 border border-[#E6D5B8] bg-transparent text-[#E6D5B8] font-bold tracking-widest uppercase hover:bg-[#E6D5B8] hover:text-black transition-colors font-mono"
                                    >
                                        [ СОХРАНИТЬ И ЗАКРЫТЬ ]
                                    </button>
                                </div>

                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
