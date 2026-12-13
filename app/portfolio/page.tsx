'use client';

import { useEffect, useRef, useState, ReactNode } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StockChart from '@/components/StockChart';
import Tilt3D from '@/components/Tilt3D';

const projects = [
  {
    title: "E-Commerce Platform",
    category: "Web Development",
    description: "Full-stack e-commerce solution with Django backend, React frontend, and PostgreSQL database. Features include user authentication, payment processing, and inventory management.",
    technologies: [] as string[],
    image: "/images/zero.png",
    link: "https://github.com/pawan-raulo7/Ecommerce.git"
  },
  {
    title: "Meeting Manager",
    category: "Web Development",
    description: "Meetly is an AI-powered meeting management platform that automatically generates meeting summaries, extracts key insights, and creates actionable tasks from meeting transcripts, helping teams stay organized and productive.",
    technologies: [] as string[],
    image: "/images/meetly.png",
    link: "https://github.com/pawan-raulo7/MeetLy.git"
  },
  {
    title: "Customer Agent",
    category: "Agentic AI",
    description: " An multi – agent AI customer support system with specialized agents for customer interactions,governance monitoring, and high – risk decision workflows.",
    technologies: [] as string[],
    image: "/images/customer.png",
    link: "https://github.com/pawan-raulo7/Customer_Support.git"
  },
  {
    title: "Web - Design",
    category: "UI/UX",
    description: "A modern freelance UI/UX portfolio website concept focused on showcasing design work, services, and client testimonials through a clean and intuitive user experience.",
    technologies: [] as string[],
    image: "/images/freelance.png",
    link: "https://github.com/pawan-raulo7/Craftrix.git"
  },
  {
    title: "Telegram Bot",
    category: "Bot Development",
    description: "A Telegram bot designed to automate user interactions, streamline workflows, and deliver instant responses through a simple and intuitive chat-based interface.",
    technologies: [] as string[],
    image: "/images/bot.png",
    link: "https://github.com/pawan-raulo7/Telegram-bot.git"
  },
];

// Filter chips are built from the categories your projects actually use
const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

const stats = [
  { value: '10+', label: 'Projects Completed' },
  { value: '50+', label: 'Technologies Used' },
  { value: '3+', label: 'Years Experience' },
  { value: '100%', label: 'Client Satisfaction' },
];

const skillCards = [
  { title: 'Full-Stack Development', desc: 'Django + React applications with 99.9% uptime', icon: 'ri-code-s-slash-line', bg: 'bg-indigo-100', text: 'text-indigo-600' },
  { title: 'Database Optimization', desc: 'PostgreSQL queries optimized for 10x performance', icon: 'ri-database-line', bg: 'bg-green-100', text: 'text-green-600' },
  { title: 'Trading Systems', desc: 'Algorithms processing 1M+ data points daily', icon: 'ri-stock-line', bg: 'bg-yellow-100', text: 'text-yellow-600' },
  { title: 'ML Models', desc: 'AI solutions with 95%+ accuracy rates', icon: 'ri-brain-line', bg: 'bg-purple-100', text: 'text-purple-600' },
];

/* Fades + slides content up when it scrolls into view */
function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* Counts up to a value like "10+" or "100%" when scrolled into view */
function CountUp({ value }: { value: string }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : '';
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(target);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1400;
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / dur);
          setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-light text-gray-900 mb-6 leading-tight">
              Portfolio
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              A collection of projects showcasing my expertise in web development, data analysis,
              AI development, and stock market solutions. Each project represents a unique challenge
              and innovative solution.
            </p>
          </Reveal>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 100}>
                <Tilt3D max={14} scale={1.05} className="text-center">
                  <div className="text-3xl font-light text-gray-900 mb-2">
                    <CountUp value={s.value} />
                  </div>
                  <div className="text-gray-600">{s.label}</div>
                </Tilt3D>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Project */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-4">
              Featured Project
            </h2>
            <p className="text-gray-600 text-lg">
              My latest achievement in stock market analysis
            </p>
          </Reveal>

          <Reveal>
            <Tilt3D
              max={3}
              scale={1.01}
              className="bg-white rounded-lg border border-gray-100 p-8 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 text-sm rounded-full mb-4">
                    Stock Market Analysis
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                    Advanced Trading Algorithm
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Developed a sophisticated trading algorithm using machine learning that analyzes
                    market patterns, sentiment data, and technical indicators to make informed trading
                    decisions. The system has shown consistent performance with risk management features.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {["Python", "TensorFlow", "Pandas", "Alpha Vantage", "PostgreSQL"].map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full hover:bg-gray-900 hover:text-white hover:-translate-y-0.5 transition-all cursor-default"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-4 text-center">
                    Algorithm Performance (Last 12 Months)
                  </h4>
                  <StockChart />
                  <div className="flex justify-between text-sm text-gray-600 mt-4">
                    <span>ROI: +24.5%</span>
                    <span>Sharpe Ratio: 1.8</span>
                    <span>Max Drawdown: -8.2%</span>
                  </div>
                </div>
              </div>
            </Tilt3D>
          </Reveal>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-4">
              Latest Projects
            </h2>
            <p className="text-gray-600 text-lg">
              Explore my diverse portfolio of projects across different domains
            </p>
          </Reveal>

          {/* Filter chips */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((c) => {
              const count = c === 'All' ? projects.length : projects.filter((p) => p.category === c).length;
              const isActive = c === active;
              return (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={`px-4 py-2 rounded-full text-sm transition-all cursor-pointer active:scale-95 ${isActive
                      ? 'bg-gray-900 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:-translate-y-0.5'
                    }`}
                >
                  {c}
                  <span className={`ml-2 text-xs ${isActive ? 'text-gray-400' : 'text-gray-500'}`}>{count}</span>
                </button>
              );
            })}
          </div>

          <div key={active} className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-center">
            {filtered.map((project, index) => (
              <Reveal key={project.title} delay={index * 100} className="h-full">
                <Tilt3D
                  max={6}
                  scale={1.02}
                  className="h-full flex flex-col bg-white rounded-lg border border-gray-100 overflow-hidden hover:border-gray-200 hover:shadow-xl transition-[border-color,box-shadow] group"
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="inline-block self-start px-3 py-1 bg-indigo-100 text-indigo-800 text-xs rounded-full mb-3">
                      {project.category}
                    </div>

                    <h3 className="font-semibold text-gray-900 mb-2">{project.title}</h3>

                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{project.description}</p>

                    {project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-4">
                        {project.technologies.slice(0, 3).map((tech, techIndex) => (
                          <span key={techIndex} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                            +{project.technologies.length - 3}
                          </span>
                        )}
                      </div>
                    )}

                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto w-full px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 hover:shadow-lg active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer text-center flex items-center justify-center gap-2 group/btn"
                    >
                      Repository
                      <i className="ri-arrow-right-up-line w-5 h-5 flex items-center justify-center transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"></i>
                    </a>
                  </div>
                </Tilt3D>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Skills in Action */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-4">
              Skills in Action
            </h2>
            <p className="text-gray-600 text-lg">
              How my technical expertise translates into real-world solutions
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillCards.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <Tilt3D
                  max={10}
                  scale={1.03}
                  className="bg-white p-6 rounded-lg border border-gray-100 text-center hover:border-gray-200 hover:shadow-xl transition-[border-color,box-shadow]"
                >
                  <div
                    className={`w-12 h-12 ${s.bg} rounded-lg flex items-center justify-center mx-auto mb-4`}
                    style={{ transform: 'translateZ(30px)' }}
                  >
                    <i className={`${s.icon} ${s.text} text-xl w-6 h-6 flex items-center justify-center`}></i>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2" style={{ transform: 'translateZ(20px)' }}>
                    {s.title}
                  </h3>
                  <p className="text-gray-600 text-sm" style={{ transform: 'translateZ(10px)' }}>
                    {s.desc}
                  </p>
                </Tilt3D>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}