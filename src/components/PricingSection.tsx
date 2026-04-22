'use client'

import { useEffect, useRef } from 'react'
import { Check, Zap, ArrowRight } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    tagline: 'For small teams getting started',
    price: '₹49,999',
    period: 'per team / year',
    highlight: false,
    features: [
      'Up to 25 learners',
      '5 program access',
      'Self-paced learning',
      'Basic analytics',
      'Email support',
      'Standard certifications',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Growth',
    tagline: 'Most popular for scaling teams',
    price: '₹1,49,999',
    period: 'per team / year',
    highlight: true,
    features: [
      'Up to 100 learners',
      '15 program access',
      'Live mentor sessions (2/month)',
      'Advanced analytics dashboard',
      'Cohort-based learning',
      'Priority support',
      'Custom learning paths',
      'IIM/IIT certifications',
    ],
    cta: 'Start Free Trial',
  },
  {
    name: 'Enterprise',
    tagline: 'For large organizations',
    price: 'Custom',
    period: 'tailored to your needs',
    highlight: false,
    features: [
      'Unlimited learners',
      'All 30+ programs',
      'Dedicated mentors',
      'Real-time ROI reporting',
      'SSO & LMS integration',
      'Dedicated account manager',
      'Custom curriculum design',
      'SLA guarantees',
      'White-labeling available',
    ],
    cta: 'Contact Sales',
  },
]

export default function PricingSection() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(r => observer.observe(r))
    return () => observer.disconnect()
  }, [])

  const scrollToContact = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section ref={ref} className="relative py-24 bg-gray-50 dark:bg-gray-900/50 overflow-hidden" id="pricing">
      {/* Blobs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="blob absolute -bottom-10 right-10 w-96 h-96 bg-brand-500 opacity-[0.07] dark:opacity-[0.05]" style={{ animationDuration: '14s', animationDelay: '3s' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="reveal text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
            Pricing
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
            Transparent pricing, <span className="gradient-text">real value</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            No hidden fees. Choose the plan that fits your organization and scale as you grow.
          </p>
        </div>

        {/* Plans */}
        <div className="reveal stagger grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`card-hover relative rounded-2xl p-7 flex flex-col transition-all duration-300 ${
                plan.highlight
                  ? 'bg-brand-500 text-white shadow-2xl shadow-brand-500/30 scale-[1.02]'
                  : 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-brand-300 dark:hover:border-brand-700'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="flex items-center gap-1 px-4 py-1.5 rounded-full bg-accent-500 text-white text-xs font-bold shadow-lg">
                    <Zap size={11} fill="white" /> Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className={`font-display font-bold text-2xl ${plan.highlight ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mt-1 ${plan.highlight ? 'text-white/70' : 'text-gray-500 dark:text-gray-400'}`}>
                  {plan.tagline}
                </p>
              </div>

              <div className="mb-6">
                <p className={`font-display text-4xl font-bold ${plan.highlight ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                  {plan.price}
                </p>
                <p className={`text-sm mt-1 ${plan.highlight ? 'text-white/60' : 'text-gray-500 dark:text-gray-400'}`}>
                  {plan.period}
                </p>
              </div>

              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      plan.highlight ? 'bg-white/20 text-white' : 'bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400'
                    }`}>
                      <Check size={12} strokeWidth={2.5} />
                    </div>
                    <span className={plan.highlight ? 'text-white/90' : 'text-gray-600 dark:text-gray-400'}>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToContact}
                className={`w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all btn-press ${
                  plan.highlight
                    ? 'bg-white text-brand-600 hover:bg-brand-50'
                    : 'bg-brand-500 text-white hover:bg-brand-600 shadow-md hover:shadow-brand-500/30'
                }`}
              >
                {plan.cta} <ArrowRight size={15} />
              </button>
            </div>
          ))}
        </div>

        <p className="reveal text-center text-sm text-gray-500 dark:text-gray-400 mt-8">
          All plans include a 14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  )
}
