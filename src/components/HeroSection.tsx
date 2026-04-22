'use client'

import { useEffect, useRef } from 'react'
import { ArrowRight, Play, Star, Building2, Users } from 'lucide-react'

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    el.classList.add('visible')
  }, [])

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white dark:bg-gray-950"
      id="hero"
    >
      {/* Blob background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Primary blob */}
        <div
          className="blob absolute -top-32 -left-32 w-[500px] h-[500px] bg-brand-500"
          style={{ animationDuration: '10s' }}
        />
        {/* Secondary blob */}
        <div
          className="blob blob-dark absolute top-1/2 -right-40 w-[450px] h-[450px] bg-accent-500"
          style={{ animationDuration: '13s', animationDelay: '3s' }}
        />
        {/* Tertiary blob */}
        <div
          className="blob blob-alt absolute -bottom-20 left-1/3 w-[350px] h-[350px] bg-purple-500"
          style={{ animationDuration: '11s', animationDelay: '6s' }}
        />
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
          style={{
            backgroundImage: `radial-gradient(circle, #4F46E5 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left: Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 dark:bg-brand-900/30 border border-brand-200 dark:border-brand-800 text-brand-700 dark:text-brand-300 text-sm font-medium animate-fade-in-up">
              <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse" />
              Trusted by 200+ Enterprise Partners
            </div>

            {/* Headline */}
            <div className="space-y-2" style={{ animationDelay: '0.1s' }}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-gray-900 dark:text-white">
                Future-Proof
                <br />
                <span className="gradient-text">Your Workforce</span>
                <br />
                with Expert L&D
              </h1>
            </div>

            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-lg">
              Accredian Enterprise equips your teams with industry-relevant skills in Data Science, AI, Product Management, and more — through live mentoring, cohort learning, and certification programs.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollTo('#contact')}
                className="group flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-base shadow-lg hover:shadow-brand-500/40 transition-all duration-200 btn-press"
              >
                Book a Free Consultation
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollTo('#programs')}
                className="group flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-semibold text-base hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
              >
                <Play size={16} className="text-brand-500 fill-brand-500" />
                View Programs
              </button>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-6 pt-2">
              <div className="flex -space-x-2">
                {['#4F46E5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'].map((color, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full border-2 border-white dark:border-gray-900 flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: color }}
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-sm font-semibold text-gray-900 dark:text-white ml-1">4.9</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">From 3,000+ learners</p>
              </div>
            </div>
          </div>

          {/* Right: Stats cards */}
          <div className="relative">
            {/* Floating card 1 */}
            <div className="animate-float bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-gray-800 w-full">
              <div className="grid grid-cols-2 gap-5">
                <div className="bg-brand-50 dark:bg-brand-900/20 rounded-xl p-4">
                  <p className="text-3xl font-bold font-display text-brand-600 dark:text-brand-400">200+</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 flex items-center gap-1.5">
                    <Building2 size={13} /> Enterprise Clients
                  </p>
                </div>
                <div className="bg-accent-500/10 dark:bg-accent-500/10 rounded-xl p-4">
                  <p className="text-3xl font-bold font-display text-accent-600">50K+</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 flex items-center gap-1.5">
                    <Users size={13} /> Learners Upskilled
                  </p>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-4">
                  <p className="text-3xl font-bold font-display text-purple-600 dark:text-purple-400">95%</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Satisfaction Rate</p>
                </div>
                <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-4">
                  <p className="text-3xl font-bold font-display text-amber-600">30+</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Programs Available</p>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 bg-white dark:bg-gray-900 rounded-xl px-4 py-3 shadow-xl border border-gray-100 dark:border-gray-800 animate-float" style={{ animationDelay: '2s' }}>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-accent-500/20 flex items-center justify-center">
                  <span className="text-accent-600 text-base">🏆</span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-900 dark:text-white">#1 Rated</p>
                  <p className="text-[10px] text-gray-500">Corporate L&D</p>
                </div>
              </div>
            </div>

            {/* Bottom badge */}
            <div className="absolute -bottom-4 left-6 bg-white dark:bg-gray-900 rounded-xl px-4 py-3 shadow-xl border border-gray-100 dark:border-gray-800 animate-float" style={{ animationDelay: '1s' }}>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-brand-500/20 flex items-center justify-center text-sm">🚀</div>
                <div>
                  <p className="text-xs font-semibold text-gray-900 dark:text-white">Live Cohorts</p>
                  <p className="text-[10px] text-gray-500">Starting every month</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white dark:from-gray-950 to-transparent pointer-events-none" />
    </section>
  )
}
