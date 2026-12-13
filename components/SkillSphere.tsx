'use client';

import { useEffect, useRef } from 'react';

export type Skill = {
    name: string;
    icon?: string; // Remix icon classes
    img?: string; // image path
    imgClass?: string;
};

// Orbit radius (fraction of max radius) and speed (radians/sec) for inner, middle, outer ring
const RING_RADII = [0.36, 0.68, 1.0];
const RING_SPEEDS = [0.55, 0.36, 0.24];
const RING_OFFSETS = [0, 0.6, 1.2];

export default function SkillSphere({ skills }: { skills: Skill[] }) {
    const boxRef = useRef<HTMLDivElement>(null);
    const sunRef = useRef<HTMLDivElement>(null);
    const ringRefs = useRef<(HTMLDivElement | null)[]>([]);
    const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
    const hoverRef = useRef(false);

    useEffect(() => {
        const box = boxRef.current;
        if (!box) return;

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const n = skills.length;

        // Split skills across 3 orbits (~25% / 35% / 40%)
        const c0 = Math.round(n * 0.25);
        const c1 = Math.round(n * 0.35);
        const counts = [c0, c1, n - c0 - c1];
        const ringOf: number[] = [];
        const idxIn: number[] = [];
        let cursor = 0;
        counts.forEach((count, r) => {
            for (let j = 0; j < count; j++) {
                ringOf[cursor] = r;
                idxIn[cursor] = j;
                cursor++;
            }
        });

        let R = 400;
        let k = 1;
        let boxH = 600;
        const measure = () => {
            const w = box.clientWidth;
            boxH = box.clientHeight;
            R = Math.max(110, Math.min(w / 2 - 60, 460));
            k = Math.min(1, Math.max(0.5, R / 380));
            if (sunRef.current) sunRef.current.style.transform = `translate(-50%, -50%) scale(${k})`;
        };
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(box);

        const state = {
            t: 0,
            spin: 0,
            velSpin: 0,
            elev: 0.5, // viewing angle: small = flat, large = from above
            speedFactor: 1,
            dragging: false,
            lastX: 0,
            lastY: 0,
        };

        const render = () => {
            // keep the system inside the box when tilted
            const maxF = Math.min(0.95, (boxH / 2 - 70) / R);
            const elevMax = Math.asin(maxF);
            state.elev = Math.min(elevMax, Math.max(0.12, state.elev));

            const f = Math.sin(state.elev);
            const c = Math.cos(state.elev);

            for (let r = 0; r < 3; r++) {
                const ring = ringRefs.current[r];
                if (!ring) continue;
                const rad = R * RING_RADII[r];
                ring.style.width = `${rad * 2}px`;
                ring.style.height = `${rad * 2 * f}px`;
            }

            for (let i = 0; i < n; i++) {
                const el = itemRefs.current[i];
                if (!el) continue;
                const r = ringOf[i];
                const rad = R * RING_RADII[r];
                const a =
                    RING_OFFSETS[r] +
                    (idxIn[i] * Math.PI * 2) / counts[r] +
                    state.t * RING_SPEEDS[r] +
                    state.spin;

                const x = Math.cos(a) * rad;
                const y = Math.sin(a) * rad * f;
                const depth = (Math.sin(a) * c + 1) / 2; // 0 = behind sun, 1 = in front
                const scale = (0.75 + 0.35 * depth) * k;

                el.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) scale(${scale})`;
                el.style.opacity = String(0.55 + 0.45 * depth);
                el.style.zIndex = String(Math.round(depth * 100)); // sun sits at z-index 50

                const label = el.lastElementChild as HTMLElement | null;
                if (label) label.style.opacity = String(Math.min(1, Math.max(0, (depth - 0.35) / 0.3)));
            }
        };

        let visible = true;
        const io = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
        });
        io.observe(box);

        let raf = 0;
        let last = performance.now();
        const loop = (now: number) => {
            raf = requestAnimationFrame(loop);
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now;
            if (!visible) return;

            const target = hoverRef.current || reduceMotion ? 0 : 1;
            state.speedFactor += (target - state.speedFactor) * 0.06;

            if (!state.dragging) {
                state.t += dt * state.speedFactor;
                state.spin += state.velSpin;
                state.velSpin *= 0.92;
            }
            render();
        };
        raf = requestAnimationFrame(loop);

        const onDown = (e: PointerEvent) => {
            state.dragging = true;
            state.lastX = e.clientX;
            state.lastY = e.clientY;
            box.setPointerCapture(e.pointerId);
            box.style.cursor = 'grabbing';
        };
        const onMove = (e: PointerEvent) => {
            if (!state.dragging) return;
            const dx = e.clientX - state.lastX;
            const dy = e.clientY - state.lastY;
            state.lastX = e.clientX;
            state.lastY = e.clientY;
            state.velSpin = dx * 0.006;
            state.spin += state.velSpin;
            state.elev += dy * 0.005;
        };
        const onUp = (e: PointerEvent) => {
            state.dragging = false;
            box.style.cursor = 'grab';
            if (box.hasPointerCapture(e.pointerId)) box.releasePointerCapture(e.pointerId);
        };

        box.addEventListener('pointerdown', onDown);
        box.addEventListener('pointermove', onMove);
        box.addEventListener('pointerup', onUp);
        box.addEventListener('pointercancel', onUp);

        return () => {
            cancelAnimationFrame(raf);
            ro.disconnect();
            io.disconnect();
            box.removeEventListener('pointerdown', onDown);
            box.removeEventListener('pointermove', onMove);
            box.removeEventListener('pointerup', onUp);
            box.removeEventListener('pointercancel', onUp);
        };
    }, [skills]);

    return (
        <div
            ref={boxRef}
            role="group"
            aria-label="Technologies I use, shown as orbiting planets. Drag to change the view."
            onDragStart={(e) => e.preventDefault()}
            className="relative w-full h-[520px] md:h-[620px] overflow-hidden select-none cursor-grab"
            style={{ touchAction: 'pan-y' }}
        >
            {/* orbit rings */}
            {[0, 1, 2].map((r) => (
                <div
                    key={r}
                    ref={(el) => {
                        ringRefs.current[r] = el;
                    }}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gray-200 pointer-events-none"
                />
            ))}

            {/* sun */}
            <div
                ref={sunRef}
                className="absolute left-1/2 top-1/2 pointer-events-none"
                style={{ zIndex: 50, transform: 'translate(-50%, -50%)' }}
            >
                <div className="absolute -inset-8 rounded-full bg-gray-900/5" />
                <div className="absolute -inset-4 rounded-full bg-gray-900/5" />
                <div className="relative w-28 h-28 rounded-full bg-gray-900 text-white flex flex-col items-center justify-center text-center shadow-[0_0_60px_rgba(17,24,39,0.25)]">
                    <span className="text-lg font-light leading-tight">Tech</span>
                    <span className="text-lg font-semibold leading-tight">Stack</span>
                </div>
            </div>

            {/* planets */}
            {skills.map((s, i) => (
                <div
                    key={s.name}
                    ref={(el) => {
                        itemRefs.current[i] = el;
                    }}
                    onPointerEnter={() => (hoverRef.current = true)}
                    onPointerLeave={() => (hoverRef.current = false)}
                    className="absolute left-1/2 top-1/2 text-center group will-change-transform"
                >
                    <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-2 group-hover:shadow-xl group-hover:-translate-y-1 transition-all">
                        {s.icon ? (
                            <i className={`${s.icon} text-2xl w-8 h-8 flex items-center justify-center`}></i>
                        ) : (
                            <img src={s.img} alt={s.name} draggable={false} className={s.imgClass ?? 'w-8 h-8'} />
                        )}
                    </div>
                    <span className="block text-sm font-medium text-gray-700 whitespace-nowrap">{s.name}</span>
                </div>
            ))}
        </div>
    );
}