'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'How quickly can we get started?',
    a: 'Most enterprise programs go live within 2 weeks of sign-off. Our onboarding team handles everything — from LMS setup to cohort scheduling — so your L&D team can stay focused on strategy.',
  },
  {
    q: 'Can programs be customized for our industry?',
    a: 'Absolutely. Every program can be tailored with industry-specific case studies, datasets, and projects. We work closely with your subject matter experts to ensure maximum relevance.',
  },
  {
    q: 'What certifications do learners receive?',
    a: 'Depending on the program, learners receive certifications co-branded with our academic partners — IIMs, IITs, ISB, and others. All certificates are verifiable online and recognized across industries.',
  },
  {
    q: 'How do you measure learning effectiveness?',
    a: 'Our analytics dashboard tracks engagement rates, assessment scores, project submissions, and completion rates in real time. We also run pre- and post-program skill assessments to measure ROI.',
  },
  {
    q: 'Is there support for non-technical employees?',
    a: 'Yes. We offer programs across all seniority levels and functions — from data literacy for business teams to advanced ML for engineers. Programs are designed with the learner\'s prior experience in mind.',
  },
  {
    q: 'Do you integrate with existing LMS platforms?',
    a: 'We support integrations with major LMS platforms including Workday Learning, SAP SuccessFactors, Cornerstone, and custom SCORM-compatible systems. SSO via Okta and Azure AD is also available.',
  },
  {
    q: 'What is the minimum team size for enterprise plans?',
    a: 'Our Starter plan supports teams from 10 learners. For smaller cohorts, we recommend our public cohort programs where employees join alongside peers from other companies.',
  },
]

export default function FAQSection() {
  const ref = useRef<HTMLElement>(null)
  const [open, setOpen] = useState<number | null>(0)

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

  return (
    <section
      ref={ref}
      className="relative py-24 bg-gray-50 dark:bg-gray-900/50 overflow-hidden"
      id="faq"
    >
      {/* Blob */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="blob absolute -top-16 right-0 w-80 h-80 bg-brand-500 opacity-[0.06] dark:opacity-[0.04]"
          style={{ animationDuration: '13s', animationDelay: '2s' }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="reveal text-center mb-14 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800">
            FAQ
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Questions we get <span className="gradient-text">all the time</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Can&apos;t find what you&apos;re looking for?{' '}
            <button
              onClick={() =>
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="text-brand-600 dark:text-brand-400 font-medium hover:underline"
            >
              Ask us directly →
            </button>
          </p>
        </div>

        {/* Accordion */}
        <div className="reveal space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`bg-white dark:bg-gray-900 rounded-xl border transition-all duration-200 overflow-hidden ${
                open === i
                  ? 'border-brand-300 dark:border-brand-700 shadow-md'
                  : 'border-gray-200 dark:border-gray-800'
              }`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-display font-semibold text-gray-900 dark:text-white text-sm sm:text-base">
                  {faq.q}
                </span>
                <ChevronDown
                  size={18}
                  className={`flex-shrink-0 text-gray-400 transition-transform duration-300 ${
                    open === i ? 'rotate-180 text-brand-500' : ''
                  }`}
                />
              </button>
              <div
                className={`transition-all duration-300 ease-in-out ${
                  open === i ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
                } overflow-hidden`}
              >
                <p className="px-6 pb-5 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
