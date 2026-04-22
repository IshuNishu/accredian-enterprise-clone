'use client'

import { useEffect, useRef, useState } from 'react'
import { Send, CheckCircle, Loader, ArrowRight, Mail, Phone, MapPin } from 'lucide-react'

const orgSizes = ['1–50', '51–200', '201–500', '500–1000', '1000+']
const interests = ['Data & AI', 'Product Management', 'Full Stack Dev', 'Cloud & DevOps', 'Business Analytics', 'Custom Program']

export default function ContactSection() {
  const ref = useRef<HTMLElement>(null)
  const [form, setForm] = useState({ name: '', email: '', company: '', phone: '', orgSize: '', interest: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(r => observer.observe(r))
    return () => observer.disconnect()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', company: '', phone: '', orgSize: '', interest: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section ref={ref} className="relative py-24 bg-white dark:bg-gray-950 overflow-hidden" id="contact">
      {/* Blobs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="blob absolute -top-20 -left-20 w-80 h-80 bg-brand-500 opacity-[0.08] dark:opacity-[0.05]" style={{ animationDuration: '11s' }} />
        <div className="blob blob-dark absolute -bottom-20 -right-20 w-80 h-80 bg-accent-500 opacity-[0.08] dark:opacity-[0.05]" style={{ animationDuration: '13s', animationDelay: '4s' }} />
        <div className="blob blob-alt absolute top-1/3 right-1/4 w-60 h-60 bg-purple-500 opacity-[0.05] dark:opacity-[0.04]" style={{ animationDuration: '15s', animationDelay: '8s' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* Left */}
          <div className="reveal space-y-8">
            <div className="space-y-4">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800">
                Get In Touch
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
                Ready to transform <span className="gradient-text">your workforce?</span>
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                Talk to our enterprise learning consultants. We&apos;ll understand your business goals and design a learning strategy that delivers measurable ROI.
              </p>
            </div>

            {/* What to expect */}
            <div className="space-y-4">
              {[
                { icon: '🎯', title: 'Free Skills Gap Analysis', desc: 'We\'ll assess your current team capabilities and identify key growth areas.' },
                { icon: '📋', title: 'Custom Program Design', desc: 'Get a tailored learning roadmap aligned with your business objectives.' },
                { icon: '⚡', title: 'Go Live in 2 Weeks', desc: 'From sign-off to your first cohort in under 2 weeks — guaranteed.' },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-900/30 flex items-center justify-center text-lg flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">{item.title}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact info */}
            <div className="space-y-3 pt-4 border-t border-gray-100 dark:border-gray-800">
              {[
                { icon: Mail, text: 'enterprise@accredian.com' },
                { icon: Phone, text: '+91 98765 43210' },
                { icon: MapPin, text: 'Gurugram, Haryana, India' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3 text-gray-600 dark:text-gray-400 text-sm">
                  <item.icon size={16} className="text-brand-500" />
                  {item.text}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="reveal">
            {status === 'success' ? (
              <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-10 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-accent-500/20 flex items-center justify-center mx-auto">
                  <CheckCircle size={32} className="text-accent-500" />
                </div>
                <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white">You&apos;re all set!</h3>
                <p className="text-gray-500 dark:text-gray-400">Our enterprise team will reach out within 24 hours to schedule your free consultation.</p>
                <button onClick={() => setStatus('idle')} className="px-6 py-2.5 rounded-xl bg-brand-500 text-white font-medium hover:bg-brand-600 transition-all btn-press">
                  Submit Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-7 sm:p-9 space-y-5 shadow-xl">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Full Name *</label>
                    <input
                      required
                      type="text"
                      placeholder="Rahul Sharma"
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-sm placeholder-gray-400 dark:placeholder-gray-500 transition-all focus:border-brand-500 dark:focus:border-brand-400"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Work Email *</label>
                    <input
                      required
                      type="email"
                      placeholder="rahul@company.com"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-sm placeholder-gray-400 dark:placeholder-gray-500 transition-all focus:border-brand-500 dark:focus:border-brand-400"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Company *</label>
                    <input
                      required
                      type="text"
                      placeholder="Acme Corp"
                      value={form.company}
                      onChange={e => setForm(f => ({ ...f, company: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-sm placeholder-gray-400 dark:placeholder-gray-500 transition-all focus:border-brand-500 dark:focus:border-brand-400"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Phone</label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-sm placeholder-gray-400 dark:placeholder-gray-500 transition-all focus:border-brand-500 dark:focus:border-brand-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Organization Size</label>
                  <div className="flex flex-wrap gap-2">
                    {orgSizes.map(size => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setForm(f => ({ ...f, orgSize: size }))}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                          form.orgSize === size
                            ? 'bg-brand-500 border-brand-500 text-white'
                            : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-brand-400'
                        }`}
                      >
                        {size} employees
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Area of Interest</label>
                  <div className="flex flex-wrap gap-2">
                    {interests.map(i => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setForm(f => ({ ...f, interest: i }))}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                          form.interest === i
                            ? 'bg-accent-500 border-accent-500 text-white'
                            : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-accent-400'
                        }`}
                      >
                        {i}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Message</label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your learning & development goals..."
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-sm placeholder-gray-400 dark:placeholder-gray-500 transition-all focus:border-brand-500 dark:focus:border-brand-400 resize-none"
                  />
                </div>

                {status === 'error' && (
                  <p className="text-sm text-red-600 dark:text-red-400">Something went wrong. Please try again.</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full py-3.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold flex items-center justify-center gap-2 transition-all btn-press disabled:opacity-70 shadow-lg hover:shadow-brand-500/40"
                >
                  {status === 'loading' ? (
                    <><Loader size={18} className="animate-spin" /> Sending...</>
                  ) : (
                    <>Book Free Consultation <ArrowRight size={16} /></>
                  )}
                </button>

                <p className="text-xs text-center text-gray-400 dark:text-gray-500">
                  By submitting, you agree to our Privacy Policy. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
