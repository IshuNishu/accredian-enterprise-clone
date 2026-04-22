'use client'

import { ArrowRight, Play, Star, Building2, Users } from 'lucide-react'

export default function HeroSection() {
  const scrollTo = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white dark:bg-gray-950" id="hero">
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="blob w-64 h-64 sm:w-96 sm:h-96 bg-brand-500" style={{ top: '-80px', left: '-80px', animationDuration: '10s' }} />
        <div className="blob blob-dark w-56 h-56 sm:w-80 sm:h-80 bg-accent-500" style={{ top: '40%', right: '-60px', animationDuration: '13s' }} />
        <div className="blob blob-alt w-48 h-48 sm:w-72 sm:h-72 bg-purple-500" style={{ bottom: '-40px', left: '30%', animationDuration: '11s' }} />
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={{ backgroundImage: `radial-gradient(circle, #4F46E5 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 dark:bg-brand-900/30 border border-brand-200 dark:border-brand-800 text-brand-700 dark:text-brand-300 text-xs sm:text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse flex-shrink-0" />
              Trusted by 200+ Enterprise Partners
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight text-gray-900 dark:text-white">
              Future-Proof<br />
              <span className="gradient-text">Your Workforce</span><br />
              with Expert L&amp;D
            </h1>

            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Accredian Enterprise equips your teams with industry-relevant skills in Data Science, AI, Product Management, and more — through live mentoring, cohort learning, and certification programs.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <button onClick={() => scrollTo('#contact')} className="group flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm sm:text-base shadow-lg transition-all btn-press">
                Book a Free Consultation
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button onClick={() => scrollTo('#programs')} className="group flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-semibold text-sm sm:text-base hover:bg-gray-100 dark:hover:bg-gray-800 transition-all">
                <Play size={14} className="text-brand-500 fill-brand-500" />
                View Programs
              </button>
            </div>

            <div className="flex items-center gap-5 justify-center lg:justify-start pt-1">
              <div className="flex -space-x-2">
                {['#4F46E5','#10b981','#f59e0b','#ef4444','#8b5cf6'].map((color, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-gray-900 flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: color }}>
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(s => <Star key={s} size={13} className="fill-amber-400 text-amber-400" />)}
                  <span className="text-sm font-semibold text-gray-900 dark:text-white ml-1">4.9</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">From 3,000+ learners</p>
              </div>
            </div>
          </div>

          <div className="relative mt-4 lg:mt-0">
            <div className="animate-float bg-white dark:bg-gray-900 rounded-2xl p-5 sm:p-6 shadow-xl border border-gray-100 dark:border-gray-800 w-full">
              <div className="grid grid-cols-2 gap-3 sm:gap-5">
                {[
                  { value: '200+', label: 'Enterprise Clients', icon: Building2, bg: 'bg-brand-50 dark:bg-brand-900/20', text: 'text-brand-600 dark:text-brand-400' },
                  { value: '50K+', label: 'Learners Upskilled', icon: Users,     bg: 'bg-accent-500/10',               text: 'text-accent-600' },
                  { value: '95%',  label: 'Satisfaction Rate',  icon: null,      bg: 'bg-purple-50 dark:bg-purple-900/20', text: 'text-purple-600 dark:text-purple-400' },
                  { value: '30+',  label: 'Programs Available', icon: null,      bg: 'bg-amber-50 dark:bg-amber-900/20',  text: 'text-amber-600' },
                ].map(({ value, label, icon: Icon, bg, text }) => (
                  <div key={label} className={`${bg} rounded-xl p-3 sm:p-4`}>
                    <p className={`text-2xl sm:text-3xl font-bold font-display ${text}`}>{value}</p>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1 flex items-center gap-1">
                      {Icon && <Icon size={12} />} {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -top-4 -right-2 sm:-right-4 bg-white dark:bg-gray-900 rounded-xl px-3 py-2 shadow-xl border border-gray-100 dark:border-gray-800 animate-float hidden sm:block" style={{ animationDelay: '2s' }}>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-accent-500/20 flex items-center justify-center text-sm">🏆</div>
                <div>
                  <p className="text-xs font-semibold text-gray-900 dark:text-white">#1 Rated</p>
                  <p className="text-[10px] text-gray-500">Corporate L&D</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 left-4 bg-white dark:bg-gray-900 rounded-xl px-3 py-2 shadow-xl border border-gray-100 dark:border-gray-800 animate-float hidden sm:block" style={{ animationDelay: '1s' }}>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-brand-500/20 flex items-center justify-center text-sm">🚀</div>
                <div>
                  <p className="text-xs font-semibold text-gray-900 dark:text-white">Live Cohorts</p>
                  <p className="text-[10px] text-gray-500">Starting every month</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white dark:from-gray-950 to-transparent pointer-events-none" />
    </section>
  )
}