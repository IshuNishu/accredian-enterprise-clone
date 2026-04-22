'use client'

import { useEffect, useRef } from 'react'
import { ClipboardList, Settings, Rocket, BarChart2, ArrowRight } from 'lucide-react'

const steps = [
  {
    step: '01',
    icon: ClipboardList,
    title: 'Discovery & Skills Audit',
    description:
      'We start with a comprehensive assessment of your current workforce capabilities, business objectives, and skill gaps using our proprietary diagnostic tools.',
    color: 'text-brand-600 dark:text-brand-400',
    bg: 'bg-brand-50 dark:bg-brand-900/30',
    border: 'border-brand-200 dark:border-brand-800',
  },
  {
    step: '02',
    icon: Settings,
    title: 'Custom Program Design',
    description:
      'Our curriculum team collaborates with your L&D leaders to build a tailored learning roadmap — blending live sessions, self-paced modules, and project work.',
    color: 'text-accent-600 dark:text-accent-400',
    bg: 'bg-accent-500/10',
    border: 'border-accent-200 dark:border-accent-800',
  },
  {
    step: '03',
    icon: Rocket,
    title: 'Cohort Launch',
    description:
      'Go live in under 2 weeks. Your employees join structured cohorts led by industry practitioners with real-world experience in their domain.',
    color: 'text-purple-600 dark:text-purple-400',
    bg: 'bg-purple-50 dark:bg-purple-900/30',
    border: 'border-purple-200 dark:border-purple-800',
  },
  {
    step: '04',
    icon: BarChart2,
    title: 'Track ROI & Scale',
    description:
      'Monitor engagement, completion rates, and skills progression in real time. Use insights to expand programs across teams and business units.',
    color: 'text-amber-600 dark:text-amber-400',
    bg: 'bg-amber-50 dark:bg-amber-900/30',
    border: 'border-amber-200 dark:border-amber-800',
  },
]

export default function HowItWorksSection() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible')
        }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach((r) => observer.observe(r))
    return () => observer.disconnect()
  }, [])

  const scrollToContact = () =>
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      ref={ref}
      className="relative py-24 bg-white dark:bg-gray-950 overflow-hidden"
      id="how-it-works"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="blob absolute top-0 left-1/4 w-80 h-80 bg-brand-500 opacity-[0.06] dark:opacity-[0.04]"
          style={{ animationDuration: '14s', animationDelay: '1s' }}
        />
        <div
          className="blob blob-alt absolute bottom-10 right-10 w-72 h-72 bg-accent-500 opacity-[0.06] dark:opacity-[0.04]"
          style={{ animationDuration: '11s', animationDelay: '5s' }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="reveal text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-800">
            How It Works
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
            From kickoff to impact{' '}
            <span className="gradient-text">in 4 steps</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Our proven implementation framework gets your teams learning fast — and keeps them
            engaged long-term.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line — desktop only */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-brand-200 via-accent-300 to-amber-200 dark:from-brand-800 dark:via-accent-800 dark:to-amber-800" />

          <div className="reveal stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {steps.map((s, idx) => {
              const Icon = s.icon
              return (
                <div key={s.step} className="relative flex flex-col items-center text-center group">
                  {/* Step circle */}
                  <div
                    className={`relative z-10 w-14 h-14 rounded-2xl ${s.bg} border ${s.border} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-200 shadow-sm`}
                  >
                    <Icon size={22} className={s.color} />
                    <span
                      className={`absolute -top-2.5 -right-2.5 w-5 h-5 rounded-full bg-white dark:bg-gray-900 border ${s.border} text-[10px] font-bold flex items-center justify-center ${s.color}`}
                    >
                      {idx + 1}
                    </span>
                  </div>

                  {/* Arrow between steps — mobile */}
                  {idx < steps.length - 1 && (
                    <div className="lg:hidden flex justify-center my-1">
                      <ArrowRight size={16} className="text-gray-300 dark:text-gray-700 rotate-90" />
                    </div>
                  )}

                  <h3 className="font-display font-bold text-gray-900 dark:text-white mb-2 text-base leading-snug">
                    {s.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                    {s.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* CTA bar */}
        <div className="reveal mt-16">
          <div className="bg-gradient-to-r from-brand-50 to-accent-500/10 dark:from-brand-900/20 dark:to-accent-500/10 rounded-2xl border border-brand-200/60 dark:border-brand-800/40 p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white">
                Ready to see it in action?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                Book a 30-minute walkthrough with our enterprise team — no commitment required.
              </p>
            </div>
            <button
              onClick={scrollToContact}
              className="flex-shrink-0 flex items-center gap-2 px-7 py-3 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm shadow-lg hover:shadow-brand-500/30 transition-all btn-press"
            >
              Schedule a Demo <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
