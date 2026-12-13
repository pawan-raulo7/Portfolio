'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Hero3D() {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = mountRef.current;
        if (!el) return;

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, el.clientWidth / el.clientHeight, 0.1, 100);
        camera.position.z = 8;

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(el.clientWidth, el.clientHeight);
        el.appendChild(renderer.domElement);

        const group = new THREE.Group();
        scene.add(group);

        // Outer wireframe shape
        const outerGeo = new THREE.IcosahedronGeometry(2.6, 1);
        const outer = new THREE.LineSegments(
            new THREE.WireframeGeometry(outerGeo),
            new THREE.LineBasicMaterial({ color: 0x111827, transparent: true, opacity: 0.22 })
        );
        group.add(outer);

        // Nodes on the outer shape's vertices
        const nodes = new THREE.Points(
            outerGeo,
            new THREE.PointsMaterial({ color: 0x111827, size: 0.07, transparent: true, opacity: 0.7 })
        );
        group.add(nodes);

        // Inner counter-rotating shape
        const innerGeo = new THREE.IcosahedronGeometry(1.4, 0);
        const inner = new THREE.LineSegments(
            new THREE.WireframeGeometry(innerGeo),
            new THREE.LineBasicMaterial({ color: 0x6b7280, transparent: true, opacity: 0.4 })
        );
        group.add(inner);

        // Floating particles
        const count = 160;
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            const r = 4 + Math.random() * 3;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            positions[i * 3 + 2] = r * Math.cos(phi);
        }
        const particleGeo = new THREE.BufferGeometry();
        particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const particles = new THREE.Points(
            particleGeo,
            new THREE.PointsMaterial({ color: 0x9ca3af, size: 0.04, transparent: true, opacity: 0.6 })
        );
        scene.add(particles);

        // Mouse parallax
        const mouse = { x: 0, y: 0 };
        const onMove = (e: PointerEvent) => {
            mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
            mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
        };
        window.addEventListener('pointermove', onMove);

        // Resize
        const ro = new ResizeObserver(() => {
            if (!el.clientWidth || !el.clientHeight) return;
            camera.aspect = el.clientWidth / el.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(el.clientWidth, el.clientHeight);
        });
        ro.observe(el);

        // Pause when off-screen
        let visible = true;
        const io = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
        });
        io.observe(el);

        let raf = 0;
        const clock = new THREE.Clock();
        const animate = () => {
            raf = requestAnimationFrame(animate);
            if (!visible) return;

            const t = clock.getElapsedTime();
            const auto = reduceMotion ? 0 : 1;

            group.rotation.y += (mouse.x * 0.9 + t * 0.15 * auto - group.rotation.y) * 0.04;
            group.rotation.x += (mouse.y * 0.6 - group.rotation.x) * 0.04;
            inner.rotation.y = -t * 0.3 * auto;
            inner.rotation.x = t * 0.2 * auto;
            particles.rotation.y = t * 0.02 * auto - mouse.x * 0.15;
            particles.rotation.x = -mouse.y * 0.1;

            group.position.y = Math.sin(t * 0.8) * 0.12 * auto;

            renderer.render(scene, camera);
        };
        animate();

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('pointermove', onMove);
            ro.disconnect();
            io.disconnect();
            [outerGeo, innerGeo, particleGeo].forEach((g) => g.dispose());
            [outer, inner, nodes, particles].forEach((o) => (o.material as THREE.Material).dispose());
            renderer.dispose();
            if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
        };
    }, []);

    return <div ref={mountRef} className="absolute inset-0 pointer-events-none" aria-hidden="true" />;
}