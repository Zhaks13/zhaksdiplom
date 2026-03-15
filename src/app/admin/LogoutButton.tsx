'use client';

import { usePathname } from 'next/navigation';
import { logoutAdmin } from './actions';

export function LogoutButton() {
    const pathname = usePathname();

    if (pathname === '/admin/login') return null;

    return (
        <form action={logoutAdmin} className="fixed top-6 right-6 lg:top-8 lg:right-12 z-50">
            <button
                type="submit"
                className="px-4 py-2 border border-neutral-700 bg-neutral-900/80 backdrop-blur-md text-neutral-400 font-mono text-xs font-bold uppercase tracking-widest hover:border-red-500 hover:text-red-500 transition-colors shadow-lg"
            >
                [ ВЫЙТИ ]
            </button>
        </form>
    );
}
