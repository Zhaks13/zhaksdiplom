'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function loginAdmin(prevState: any, formData: FormData) {
    const login = formData.get('login');
    const password = formData.get('password');

    if (login === 'sett' && password === 'w3000') {
        const cookieStore = await cookies();
        cookieStore.set('admin-auth', 'true', {
            path: '/',
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 60 * 60 * 24 * 7 // 1 week
        });
        redirect('/admin');
    }

    return { error: 'Неверный логин или пароль' };
}

export async function logoutAdmin() {
    const cookieStore = await cookies();
    cookieStore.delete('admin-auth');
    redirect('/admin/login');
}
