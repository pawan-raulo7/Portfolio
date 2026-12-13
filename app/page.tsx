'use client';

import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Tilt3D from '@/components/Tilt3D';
import SkillSphere, { type Skill } from '../components/SkillSphere';
import Link from 'next/link';

const Hero3D = dynamic(() => import('@/components/Hero3D'), { ssr: false });

const skills: Skill[] = [
  { name: 'React', icon: 'ri-reactjs-line text-blue-500' },
  { name: 'Angular', icon: 'ri-angularjs-line text-red-600' },
  { name: 'Node.js', icon: 'ri-nodejs-line text-green-600' },
  { name: 'MongoDB', icon: 'ri-database-2-line text-orange-500' },
  { name: 'GitHub', icon: 'ri-github-fill text-gray-800' },
  { name: 'Figma', img: '/images/figma.png', imgClass: 'w-8 h-8 object-contain' },
  { name: 'Flutter', icon: 'ri-flutter-line text-blue-400' },
  { name: 'Tailwind', icon: 'ri-tailwind-css-line text-teal-500' },
  { name: 'HTML5', icon: 'ri-html5-line text-orange-600' },
  { name: 'CSS3', icon: 'ri-css3-line text-blue-600' },
  { name: 'Supabase', img: '/images/supabase.png' },
  { name: 'Python', img: '/images/python.png' },
  { name: 'PostgreSQL', img: '/images/postgre.png' },
  { name: 'Git', img: '/images/git.png' },
  { name: 'Java', img: '/images/java.png' },
  { name: 'Tableau', img: '/images/dashboard.png' },
  { name: 'Wordpress', img: '/images/wordpress.png', imgClass: 'w-14 h-14' },
  { name: 'Canva', img: '/images/canva.png' },
  { name: 'Machine Learning', img: '/images/machine-learning.png' },
  { name: 'MySQL', img: '/images/sql.png' },
];

const services = [
  { title: 'Web Development', desc: 'Full-stack web applications with modern frameworks', icon: 'ri-code-s-slash-line', bg: 'bg-indigo-100', text: 'text-indigo-600' },
  { title: 'Machine Learning', desc: 'Advanced machine learning and intelligent systems solutions', icon: 'ri-bar-chart-line', bg: 'bg-green-100', text: 'text-green-600' },
  { title: 'Stock Market', desc: 'Trading strategies and market analysis tools', icon: 'ri-stock-line', bg: 'bg-yellow-100', text: 'text-yellow-600' },
  { title: 'AI Development', desc: 'AI-powered applications', icon: 'ri-robot-line', bg: 'bg-purple-100', text: 'text-purple-600' },
];

const stats = [
  { value: '10+', label: 'Real Projects' },
  { value: '3+', label: 'Years Experience' },
  { value: 'Winner', label: 'Hackathon Winner' },
  { value: '5+', label: 'Technologies' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-white">
        <Hero3D />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-light text-gray-900 mb-6 leading-tight">
              Pawan Raulo
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 font-light">
              Machine Learning Engineer
            </p>
            <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed">
              Turning data into intelligent systems by building and optimizing machine learning models for real-world impact.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Tilt3D max={10} scale={1.06}>
                <Link
                  href="/portfolio"
                  className="block px-8 py-3 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors whitespace-nowrap cursor-pointer"
                >
                  View My Work
                </Link>
              </Tilt3D>
              <Tilt3D max={10} scale={1.06}>
                <Link
                  href="https://drive.google.com/file/d/1WYKO456UQFaZQOR3rScDkYroeHUK5m-N/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-8 py-3 border border-gray-300 text-gray-700 rounded-full hover:border-gray-900 hover:text-gray-900 transition-colors whitespace-nowrap cursor-pointer bg-white/70"
                >
                  Resume
                </Link>
              </Tilt3D>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
              {stats.map((s) => (
                <Tilt3D key={s.label} max={14} className="text-center">
                  <div className="text-2xl font-semibold text-gray-900 mb-1">{s.value}</div>
                  <div className="text-sm text-gray-600">{s.label}</div>
                </Tilt3D>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Technologies I Use</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              I combine AI, software engineering, and modern technologies to create intelligent, scalable, and impactful solutions.
            </p>
          </div>
          <SkillSphere skills={skills} />
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-4">What I Do</h2>
            <p className="text-gray-600 text-lg">Comprehensive digital solutions for modern businesses</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((s) => (
              <Tilt3D
                key={s.title}
                max={10}
                scale={1.03}
                className="text-center p-6 bg-white rounded-lg border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-[border-color,box-shadow]"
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
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}