'use client'

import { useEffect, useRef } from 'react'

const partners = [
  'Google', 'Microsoft', 'Amazon', 'Flipkart', 'Paytm',
  'Infosys', 'TCS', 'Wipro', 'HCL', 'Accenture',
  'IBM', 'Deloitte', 'KPMG', 'McKinsey', 'BCG',
]

export default function PartnersSection() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    const el = ref.current
    if (el) {
      el.querySelectorAll('.reveal').forEach(r => observer.observe(r))
    }
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="py-16 bg-gray-50 dark:bg-gray-900/50" id="partners">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center mb-10">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-widest">
            Trusted by teams at leading companies
          </p>
        </div>

        {/* Marquee */}
        <div className="relative overflow-hidden">
          <div className="flex gap-12 animate-[marquee_25s_linear_infinite]" style={{ width: 'max-content' }}>
            {[...partners, ...partners].map((p, i) => (
              <div
                key={i}
                className="flex items-center justify-center px-6 py-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-200/60 dark:border-gray-700/60 shadow-sm min-w-[120px]"
              >
                <span className="font-display font-semibold text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">{p}</span>
              </div>
            ))}
          </div>
          {/* Fade edges */}
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-gray-50 dark:from-gray-900/50 to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-gray-50 dark:from-gray-900/50 to-transparent pointer-events-none" />
        </div>

        <style jsx>{`
          @keyframes marquee {
            0%   { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </div>
    </section>
  )
}
