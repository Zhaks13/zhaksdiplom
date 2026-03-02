"use client";

import { ReactLenis, useLenis } from "@studio-freight/react-lenis";
import { ReactNode, useEffect } from "react";

export default function SmoothScroll({ children }: { children: ReactNode }) {
    const lenis = useLenis();

    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const anchor = target.closest("a");

            if (anchor && anchor.hash && anchor.hash.startsWith("#")) {
                e.preventDefault();
                const targetId = anchor.hash;
                const element = document.querySelector(targetId) as HTMLElement;

                if (element && lenis) {
                    lenis.scrollTo(element);
                }
            }
        };

        document.addEventListener("click", handleClick);

        return () => {
            document.removeEventListener("click", handleClick);
        };
    }, [lenis]);

    return (
        <ReactLenis root options={{ lerp: 0.1, duration: 1.2, wheelMultiplier: 1 }}>
            {children as any}
        </ReactLenis>
    );
}
