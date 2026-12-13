'use client';

import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Tilt3D from '@/components/Tilt3D';

const MAX_CHARS = 500;

const inputClass =
  'w-full px-4 py-3 border border-gray-300 rounded-lg bg-white focus:outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-900/10 focus:-translate-y-0.5 transition-all duration-200 text-sm';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        mode: 'cors',
        referrerPolicy: 'no-referrer',
        body: JSON.stringify({
          access_key: 'e237f833-e8d1-4ed0-af2e-ad4c22a053a2',
          from_name: formData.name,
          email: formData.email,
          subject: formData.subject || 'New Contact Form Message',
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setIsSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setIsSubmitted(false), 4000);
      } else {
        setError(result.message || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      console.error('Form submission error:', err);
      setError('Error submitting the form. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('pawanraulo@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the mailto link still works */
    }
  };

  const reveal = (delay: number) => ({
    className: `transition-all duration-700 ease-out ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`,
    style: { transitionDelay: `${delay}ms` },
  });

  const charPct = Math.min(100, (formData.message.length / MAX_CHARS) * 100);
  const nearLimit = formData.message.length >= 450;

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-6">
          <div {...reveal(0)} className={`text-center mb-16 ${reveal(0).className}`}>
            <h1 className="text-4xl md:text-6xl font-light text-gray-900 mb-6 leading-tight">
              Contact
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Ready to start your next project? Let's discuss how I can help bring your ideas to life
              with innovative technology solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div {...reveal(150)}>
              <div className="bg-gray-50 p-8 rounded-lg hover:shadow-xl transition-shadow duration-300">
                <h2 className="text-2xl font-semibold text-gray-900 mb-6">Send a Message</h2>

                {/* Success banner (slides open) */}
                <div
                  className={`grid transition-all duration-500 ease-out ${isSubmitted ? 'grid-rows-[1fr] opacity-100 mb-6' : 'grid-rows-[0fr] opacity-0'
                    }`}
                >
                  <div className="overflow-hidden">
                    <div className="p-4 bg-green-100 border border-green-200 text-green-800 rounded-lg">
                      <div className="flex items-center">
                        <i className="ri-check-circle-line text-green-600 mr-2 w-5 h-5 flex items-center justify-center"></i>
                        Thank you! Your message has been sent successfully.
                      </div>
                    </div>
                  </div>
                </div>

                {/* Error banner (slides open) */}
                <div
                  className={`grid transition-all duration-500 ease-out ${error ? 'grid-rows-[1fr] opacity-100 mb-6' : 'grid-rows-[0fr] opacity-0'
                    }`}
                >
                  <div className="overflow-hidden">
                    <div className="p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg flex items-center">
                      <i className="ri-error-warning-line text-red-600 mr-2 w-5 h-5 flex items-center justify-center"></i>
                      {error}
                    </div>
                  </div>
                </div>

                <form id="contact-form" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="group">
                      <label className="block text-gray-700 group-focus-within:text-gray-900 font-medium mb-2 transition-colors">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className={inputClass}
                        placeholder="Your full name"
                      />
                    </div>
                    <div className="group">
                      <label className="block text-gray-700 group-focus-within:text-gray-900 font-medium mb-2 transition-colors">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className={inputClass}
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div className="mb-6 group">
                    <label className="block text-gray-700 group-focus-within:text-gray-900 font-medium mb-2 transition-colors">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className={inputClass}
                      placeholder="Project discussion, consultation, etc."
                    />
                  </div>

                  <div className="mb-6 group">
                    <label className="block text-gray-700 group-focus-within:text-gray-900 font-medium mb-2 transition-colors">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      maxLength={MAX_CHARS}
                      className={`${inputClass} resize-none`}
                      placeholder="Tell me about your project requirements, timeline, and any specific questions you have..."
                    ></textarea>

                    {/* Character progress */}
                    <div className="mt-2 h-1 w-full bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${nearLimit ? 'bg-red-500' : 'bg-gray-900'
                          }`}
                        style={{ width: `${charPct}%` }}
                      />
                    </div>
                    <div
                      className={`text-right text-sm mt-1 transition-colors ${nearLimit ? 'text-red-500' : 'text-gray-500'
                        }`}
                    >
                      {formData.message.length}/{MAX_CHARS} characters
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="group w-full px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 hover:shadow-lg active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    disabled={formData.message.length > MAX_CHARS || isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <i className="ri-loader-4-line animate-spin w-5 h-5 flex items-center justify-center"></i>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <i className="ri-send-plane-fill w-5 h-5 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"></i>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Contact Information */}
            <div {...reveal(300)}>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Get in Touch</h2>

              <div className="space-y-4 mb-8">
                {/* Email */}
                <Tilt3D
                  max={8}
                  scale={1.02}
                  className="p-4 rounded-xl border border-transparent hover:border-gray-200 hover:bg-white hover:shadow-lg transition-[border-color,background-color,box-shadow]"
                >
                  <div className="flex items-start space-x-4">
                    <div
                      className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ transform: 'translateZ(25px)' }}
                    >
                      <i className="ri-mail-line text-indigo-600 w-5 h-5 flex items-center justify-center"></i>
                    </div>
                    <div className="flex-1" style={{ transform: 'translateZ(12px)' }}>
                      <h3 className="font-semibold text-gray-900">Email</h3>
                      <a
                        href="mailto:pawanraulo@gmail.com"
                        className="text-gray-600 hover:text-gray-900 transition-colors"
                      >
                        pawanraulo@gmail.com
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label="Copy email address"
                      className="flex items-center gap-1 px-3 py-1.5 rounded-full text-sm bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors cursor-pointer"
                    >
                      <i
                        className={`${copied ? 'ri-check-line text-green-600' : 'ri-file-copy-line'
                          } w-4 h-4 flex items-center justify-center`}
                      ></i>
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </Tilt3D>

                {/* Location */}
                <Tilt3D
                  max={8}
                  scale={1.02}
                  className="p-4 rounded-xl border border-transparent hover:border-gray-200 hover:bg-white hover:shadow-lg transition-[border-color,background-color,box-shadow]"
                >
                  <div className="flex items-start space-x-4">
                    <div
                      className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ transform: 'translateZ(25px)' }}
                    >
                      <i className="ri-map-pin-line text-green-600 w-5 h-5 flex items-center justify-center"></i>
                    </div>
                    <div style={{ transform: 'translateZ(12px)' }}>
                      <h3 className="font-semibold text-gray-900">Location</h3>
                      <p className="text-gray-600">Hyderabad, India</p>
                    </div>
                  </div>
                </Tilt3D>

                {/* Github */}
                <Tilt3D
                  max={8}
                  scale={1.02}
                  className="p-4 rounded-xl border border-transparent hover:border-gray-200 hover:bg-white hover:shadow-lg transition-[border-color,background-color,box-shadow]"
                >
                  <div className="flex items-start space-x-4">
                    <div
                      className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ transform: 'translateZ(25px)' }}
                    >
                      <i className="ri-github-fill text-gray-900 w-5 h-5 flex items-center justify-center"></i>
                    </div>
                    <div style={{ transform: 'translateZ(12px)' }}>
                      <h3 className="font-semibold text-gray-900">Github</h3>
                      <a
                        href="https://github.com/pawan-raulo7"
                        className="text-gray-600 hover:text-gray-900 transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        github.com/pawan-raulo7
                      </a>
                    </div>
                  </div>
                </Tilt3D>
              </div>

              {/* Social Links */}
              <div className="mb-8">
                <h3 className="font-semibold text-gray-900 mb-4">Connect With Me</h3>
                <div className="flex space-x-4">
                  <Tilt3D max={25} scale={1.15}>
                    <a
                      href="https://www.linkedin.com/in/pawan-raulo-349526326"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center hover:bg-blue-200 hover:shadow-lg transition-all cursor-pointer"
                    >
                      <i className="ri-linkedin-fill text-blue-600 w-6 h-6 flex items-center justify-center"></i>
                    </a>
                  </Tilt3D>
                  <Tilt3D max={25} scale={1.15}>
                    <a
                      href="mailto:pawanraulo@gmail.com"
                      aria-label="Send an email"
                      className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 hover:shadow-lg transition-all cursor-pointer"
                    >
                      <i className="ri-mail-fill text-gray-700 w-6 h-6 flex items-center justify-center"></i>
                    </a>
                  </Tilt3D>
                </div>
              </div>

              {/* Current Status */}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}