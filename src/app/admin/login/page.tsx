'use client';

import React from 'react';
import { loginAdmin } from '../actions';
import { useFormState, useFormStatus } from 'react-dom';

const initialState = {
    error: '',
};

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <button
            type="submit"
            disabled={pending}
            className={`w-full py-4 border font-bold tracking-widest uppercase transition-colors font-mono ${pending
                    ? 'border-neutral-700 bg-neutral-800 text-neutral-500 cursor-not-allowed'
                    : 'border-neutral-400 bg-neutral-100 text-neutral-950 hover:bg-neutral-300'
                }`}
        >
            {pending ? '[ ВХОД... ]' : '[ ВОЙТИ ]'}
        </button>
    );
}

export default function LoginPage() {
    const [state, formAction] = useFormState(loginAdmin, initialState);

    return (
        <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center p-6 text-neutral-100 font-sans">
            <div className="w-full max-w-md border border-neutral-800 bg-neutral-900/50 p-8 md:p-12 relative overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-0 left-0 w-2 h-full bg-neutral-500"></div>
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neutral-500 to-transparent"></div>

                <div className="mb-10 text-center">
                    <h1 className="text-2xl font-bold tracking-widest uppercase inline-block border-b-2 border-neutral-100 pb-2 mb-2">
                        СТОЛЯРНЫЙ ДВОР
                    </h1>
                    <div className="text-xs text-neutral-500 font-mono tracking-wider">
                        АВТОРИЗАЦИЯ ДОСТУПА
                    </div>
                </div>

                <form action={formAction} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-neutral-400 uppercase tracking-wide font-mono">
                            ЛОГИН
                        </label>
                        <input
                            type="text"
                            name="login"
                            required
                            autoComplete="username"
                            className="w-full bg-neutral-900 border border-neutral-700 text-neutral-200 p-4 focus:outline-none focus:border-neutral-400 focus:ring-1 focus:ring-neutral-400 font-mono transition-colors"
                            placeholder="Введите логин"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-neutral-400 uppercase tracking-wide font-mono">
                            ПАРОЛЬ
                        </label>
                        <input
                            type="password"
                            name="password"
                            required
                            autoComplete="current-password"
                            className="w-full bg-neutral-900 border border-neutral-700 text-neutral-200 p-4 focus:outline-none focus:border-neutral-400 focus:ring-1 focus:ring-neutral-400 font-mono transition-colors tracking-widest"
                            placeholder="••••••"
                        />
                    </div>

                    {state?.error && (
                        <div className="p-4 border border-red-900/50 bg-red-950/20 text-red-500 text-sm font-mono tracking-wide text-center">
                            {state.error}
                        </div>
                    )}

                    <div className="pt-4">
                        <SubmitButton />
                    </div>
                </form>
            </div>

            <div className="mt-8 text-neutral-600 font-mono text-xs tracking-widest uppercase">
                SECURE_CONNECTION // ADMIN_PANEL
            </div>
        </div>
    );
}
