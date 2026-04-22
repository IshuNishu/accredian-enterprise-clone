'use client'

import { useEffect, useRef } from 'react'
import { BookOpen, Users, Award, BarChart3, Zap, Globe, Shield, Clock } from 'lucide-react'

const solutions = [
  {
    icon: BookOpen,
    title: 'Curated Learning Paths',
    description: 'Tailored curriculum designed by industry experts aligned with your business goals and team skill gaps.',
    color: 'bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400',
    border: 'hover:border-brand-300 dark:hover:border-brand-700',
  },
  {
    icon: Users,
    title: 'Live Expert Mentoring',
    description: 'Real-time sessions with experienced practitioners who guide your teams through hands-on projects.',
    color: 'bg-accent-500/10 dark:bg-accent-500/10 text-accent-600',
    border: 'hover:border-accent-300 dark:hover:border-accent-700',
  },
  {
    icon: Award,
    title: 'Industry Certifications',
    description: 'Globally recognized credentials from top institutions that validate your team\'s expertise.',
    color: 'bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
    border: 'hover:border-purple-300 dark:hover:border-purple-700',
  },
  {
    icon: BarChart3,
    title: 'Learning Analytics',
    description: 'Real-time dashboards to track progress, engagement, and ROI across your entire organization.',
    color: 'bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400',
    border: 'hover:border-amber-300 dark:hover:border-amber-700',
  },
  {
    icon: Zap,
    title: 'Rapid Onboarding',
    description: 'Get your learning programs live in under 2 weeks with our turnkey implementation support.',
    color: 'bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400',
    border: 'hover:border-rose-300 dark:hover:border-rose-700',
  },
  {
    icon: Globe,
    title: 'Cohort-Based Learning',
    description: 'Collaborative learning with peers in structured cohorts for higher completion and engagement rates.',
    color: 'bg-sky-50 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400',
    border: 'hover:border-sky-300 dark:hover:border-sky-700',
  },
  {
    icon: Shield,
    title: 'Enterprise-Grade Security',
    description: 'SOC 2 compliant infrastructure with SSO integration, data privacy controls, and dedicated support.',
    color: 'bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400',
    border: 'hover:border-teal-300 dark:hover:border-teal-700',
  },
  {
    icon: Clock,
    title: 'Flexible Scheduling',
    description: 'Self-paced and instructor-led options that fit into your employees\' busy work schedules.',
    color: 'bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
    border: 'hover:border-orange-300 dark:hover:border-orange-700',
  },
]

export default function SolutionsSection() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(r => observer.observe(r))
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="relative py-24 bg-white dark:bg-gray-950 overflow-hidden" id="solutions">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="blob absolute top-10 right-0 w-72 h-72 bg-brand-500 opacity-10 dark:opacity-5" style={{ animationDuration: '14s' }} />
        <div className="blob blob-dark absolute bottom-10 left-0 w-64 h-64 bg-accent-500 opacity-10 dark:opacity-5" style={{ animationDuration: '12s', animationDelay: '5s' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="reveal text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800">
            Our Solutions
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
            Everything your L&D team needs,
            <span className="gradient-text"> in one platform</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            From skill gap analysis to certification — we handle the full learning lifecycle so you can focus on your business.
          </p>
        </div>

        {/* Grid */}
        <div className="reveal stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {solutions.map((s) => {
            const Icon = s.icon
            return (
              <div
                key={s.title}
                className={`card-hover group p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 ${s.border} transition-all duration-200 cursor-default`}
              >
                <div className={`w-11 h-11 rounded-xl ${s.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon size={20} />
                </div>
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-2 leading-snug">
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
    </section>
  )
}
