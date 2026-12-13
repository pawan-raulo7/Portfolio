'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pill, setPill] = useState({ left: 0, width: 0, show: false });

  const barRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const activeIndex = links.findIndex((l) =>
    l.href === '/' ? pathname === '/' : pathname.startsWith(l.href)
  );

  const movePill = (i: number) => {
    const el = linkRefs.current[i];
    if (!el) return;
    setPill({ left: el.offsetLeft, width: el.offsetWidth, show: true });
  };

  const resetPill = () => {
    if (activeIndex >= 0) movePill(activeIndex);
    else setPill((p) => ({ ...p, show: false }));
  };

  // Keep the pill on the active page link
  useEffect(() => {
    resetPill();
    document.fonts?.ready.then(resetPill);
    window.addEventListener('resize', resetPill);
    return () => window.removeEventListener('resize', resetPill);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Shrink on scroll + progress bar
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, y / max) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-gray-100 transition-all duration-300 ${scrolled ? 'bg-white/90 shadow-sm' : 'bg-white/70'
        }`}
    >
      <nav className={`px-6 transition-all duration-300 ${scrolled ? 'py-2' : 'py-4'}`}>
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-5 group" aria-label="Home">
            <div
              className={`relative rounded-xl bg-gray-900 text-white flex items-center justify-center shadow-md transition-all duration-500 group-hover:rotate-[360deg] group-hover:rounded-full ${scrolled ? 'w-9 h-9' : 'w-10 h-10'
                }`}
            >
              <span className="font-semibold text-lg leading-none">P</span>
              <span className="absolute bottom-2 right-2 w-1.5 h-1.5 rounded-full bg-gray-400" />
            </div>
            <span className="hidden sm:block text-gray-900 font-light tracking-wide">
              Pawan<span className="font-semibold"> Raulo</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center relative" onMouseLeave={resetPill}>
            {/* sliding pill */}
            <div
              className="absolute top-0 h-full rounded-full bg-gray-100 transition-all duration-300 ease-out pointer-events-none"
              style={{ left: pill.left, width: pill.width, opacity: pill.show ? 1 : 0 }}
            />
            {links.map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                ref={(el) => {
                  linkRefs.current[i] = el;
                }}
                onMouseEnter={() => movePill(i)}
                className={`relative z-10 px-5 py-2 rounded-full transition-colors ${i === activeIndex
                  ? 'text-gray-900 font-medium'
                  : 'text-gray-600 hover:text-gray-900'
                  }`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button (animated hamburger) */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden relative w-10 h-10"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <span
              className={`absolute left-2.5 h-0.5 w-5 bg-gray-900 transition-all duration-300 ${isMenuOpen ? 'top-[19px] rotate-45' : 'top-3.5'
                }`}
            />
            <span
              className={`absolute left-2.5 top-[19px] h-0.5 w-5 bg-gray-900 transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'
                }`}
            />
            <span
              className={`absolute left-2.5 h-0.5 w-5 bg-gray-900 transition-all duration-300 ${isMenuOpen ? 'top-[19px] -rotate-45' : 'top-6'
                }`}
            />
          </button>
        </div>

        {/* Mobile Menu (slides open) */}
        <div
          className={`md:hidden grid transition-[grid-template-rows] duration-300 ease-out ${isMenuOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
            }`}
        >
          <div className="overflow-hidden">
            <div className="mt-4 py-4 border-t border-gray-100 flex flex-col space-y-1">
              {links.map((l, i) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setIsMenuOpen(false)}
                  style={{ transitionDelay: isMenuOpen ? `${i * 60 + 100}ms` : '0ms' }}
                  className={`px-3 py-2 rounded-lg transition-all duration-300 ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
                    } ${i === activeIndex
                      ? 'bg-gray-100 text-gray-900 font-medium'
                      : 'text-gray-700 hover:bg-gray-50'
                    }`}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Scroll progress bar */}

    </header>
  );
}