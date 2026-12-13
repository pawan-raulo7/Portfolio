'use client';

import { useRef, ReactNode } from 'react';

interface Tilt3DProps {
    children: ReactNode;
    className?: string;
    max?: number; // max tilt in degrees
    scale?: number;
}

export default function Tilt3D({ children, className = '', max = 12, scale = 1.05 }: Tilt3DProps) {
    const ref = useRef<HTMLDivElement>(null);

    const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
        const el = ref.current;
        if (!el || e.pointerType === 'touch') return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rotY = (px - 0.5) * 2 * max;
        const rotX = -(py - 0.5) * 2 * max;

        el.style.transition = 'transform 0.1s ease-out';
        el.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(${scale}, ${scale}, ${scale})`;
    };

    const handleLeave = () => {
        const el = ref.current;
        if (!el) return;
        el.style.transition = 'transform 0.4s ease-out';
        el.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    };

    return (
        <div
            ref={ref}
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
            className={className}
            style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
        >
            {children}
        </div>
    );
}