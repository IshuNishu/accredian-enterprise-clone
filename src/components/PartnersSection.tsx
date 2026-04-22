'use client'

import { useReveal } from '@/hooks/useReveal'

const partners = ['Google','Microsoft','Amazon','Flipkart','Paytm','Infosys','TCS','Wipro','HCL','Accenture','IBM','Deloitte','KPMG','McKinsey','BCG']

export default function PartnersSection() {
  const ref = useReveal()
  return (
    <section ref={ref} className="py-14 bg-gray-50 dark:bg-gray-900/50" id="partners">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center mb-8">
          <p className="text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-widest">Trusted by teams at leading companies</p>
        </div>
        <div className="relative overflow-hidden">
          <div className="flex gap-8 sm:gap-12" style={{ width: 'max-content', animation: 'marquee 25s linear infinite' }}>
            {[...partners, ...partners].map((p, i) => (
              <div key={i} className="flex items-center justify-center px-5 py-2.5 rounded-xl bg-white dark:bg-gray-800 border border-gray-200/60 dark:border-gray-700/60 shadow-sm min-w-[100px] sm:min-w-[120px]">
                <span className="font-display font-semibold text-xs sm:text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">{p}</span>
              </div>
            ))}
          </div>
          <div className="absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-gray-50 dark:from-gray-900/50 to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-gray-50 dark:from-gray-900/50 to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  )
}