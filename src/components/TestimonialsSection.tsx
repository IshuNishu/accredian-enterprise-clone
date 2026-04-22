'use client'

import { useEffect, useRef, useState } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'Head of L&D',
    company: 'Paytm',
    avatar: 'RS',
    color: '#4F46E5',
    rating: 5,
    text: "Accredian transformed how we approach upskilling. The cohort-based learning model had our teams engaged like never before — 94% completion rate on our first program. Their curriculum team was deeply collaborative and understood our business context.",
    metric: '94% completion rate',
  },
  {
    name: 'Priya Nair',
    role: 'VP of Engineering',
    company: 'Flipkart',
    avatar: 'PN',
    color: '#10b981',
    rating: 5,
    text: "We needed to rapidly upskill 500 engineers on ML and AI. Accredian built a custom learning path within two weeks and delivered outstanding results. The mentors were industry practitioners who spoke directly to our tech challenges.",
    metric: '500 engineers trained',
  },
  {
    name: 'Ankit Gupta',
    role: 'CHRO',
    company: 'Infosys',
    avatar: 'AG',
    color: '#8b5cf6',
    rating: 5,
    text: "The learning analytics dashboard gave us visibility we never had before. We could see engagement, progress, and ROI in real time. Our hiring quality improved significantly after certifying our teams through Accredian.",
    metric: '40% skills improvement',
  },
  {
    name: 'Sneha Reddy',
    role: 'Product Director',
    company: 'Amazon India',
    avatar: 'SR',
    color: '#f59e0b',
    rating: 5,
    text: "The Product Management program is genuinely world-class. My team came out with frameworks, confidence, and a shared vocabulary that made us instantly more effective. Best corporate training investment we've made.",
    metric: '30% faster roadmapping',
  },
  {
    name: 'Vikram Singh',
    role: 'CTO',
    company: 'HDFC Bank',
    avatar: 'VS',
    color: '#ef4444',
    rating: 5,
    text: "Security, compliance, and enterprise-grade support were non-negotiables for us. Accredian met every criterion and then exceeded expectations with the quality of instruction. Our cloud migration team is now fully certified.",
    metric: '100% cloud cert rate',
  },
]

export default function TestimonialsSection() {
  const ref = useRef<HTMLElement>(null)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(r => observer.observe(r))
    return () => observer.disconnect()
  }, [])

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent((c) => (c + 1) % testimonials.length)

  const t = testimonials[current]

  return (
    <section ref={ref} className="relative py-24 bg-white dark:bg-gray-950 overflow-hidden" id="success">
      {/* Blobs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="blob absolute top-0 right-0 w-80 h-80 bg-brand-500 opacity-[0.07] dark:opacity-[0.04]" style={{ animationDuration: '13s', animationDelay: '1s' }} />
        <div className="blob blob-alt absolute bottom-0 left-10 w-72 h-72 bg-accent-500 opacity-[0.07] dark:opacity-[0.04]" style={{ animationDuration: '16s', animationDelay: '6s' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="reveal text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-800">
            Success Stories
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
            Trusted by leaders, <span className="gradient-text">loved by learners</span>
          </h2>
        </div>

        {/* Testimonial card */}
        <div className="reveal max-w-4xl mx-auto">
          <div className="relative bg-white dark:bg-gray-900 rounded-3xl p-8 sm:p-12 border border-gray-200 dark:border-gray-800 shadow-xl">
            <Quote size={48} className="absolute top-8 right-8 text-brand-200 dark:text-brand-900" />
            <div className="flex items-start gap-6 mb-8">
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-bold text-lg font-display flex-shrink-0"
                style={{ backgroundColor: t.color }}
              >
                {t.avatar}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-1">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <h4 className="font-display font-bold text-gray-900 dark:text-white">{t.name}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">{t.role} · {t.company}</p>
              </div>
              <div className="ml-auto hidden sm:block">
                <span className="px-4 py-1.5 rounded-full bg-accent-500/10 text-accent-700 dark:text-accent-400 text-xs font-semibold border border-accent-200 dark:border-accent-800">
                  {t.metric}
                </span>
              </div>
            </div>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed italic">
              &ldquo;{t.text}&rdquo;
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${i === current ? 'w-8 bg-brand-500' : 'w-2 bg-gray-300 dark:bg-gray-700'}`}
                />
              ))}
            </div>
            {/* Arrows */}
            <div className="flex gap-3">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-gray-300 dark:border-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full bg-brand-500 flex items-center justify-center text-white hover:bg-brand-600 transition-all"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
