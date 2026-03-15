import React from 'react';
import { LogoutButton } from './LogoutButton';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <LogoutButton />
            {children}
        </>
    );
}
