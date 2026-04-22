'use client'

import { useEffect, useRef, useState } from 'react'

const stats = [
  { value: 200, suffix: '+', label: 'Enterprise Partners', description: 'From startups to Fortune 500 companies' },
  { value: 50, suffix: 'K+', label: 'Learners Upskilled', description: 'Across India and globally' },
  { value: 95, suffix: '%', label: 'Satisfaction Rate', description: 'Based on post-program surveys' },
  { value: 30, suffix: '+', label: 'Expert Programs', description: 'Covering top in-demand domains' },
  { value: 4.9, suffix: '/5', label: 'Average Rating', description: 'Across all programs and cohorts' },
  { value: 150, suffix: '+', label: 'Industry Mentors', description: 'With 10+ years of experience' },
]

function useCountUp(target: number, duration: number, shouldStart: boolean) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!shouldStart) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start * 10) / 10)
    }, 16)
    return () => clearInterval(timer)
  }, [target, duration, shouldStart])
  return count
}

function StatCard({ stat, shouldStart }: { stat: typeof stats[0]; shouldStart: boolean }) {
  const count = useCountUp(stat.value, 1500, shouldStart)
  const display = stat.value % 1 !== 0 ? count.toFixed(1) : Math.floor(count)
  return (
    <div className="text-center p-6 lg:p-8 space-y-2">
      <p className="font-display text-4xl lg:text-5xl font-bold text-white">
        {display}{stat.suffix}
      </p>
      <p className="font-semibold text-white/90 text-lg">{stat.label}</p>
      <p className="text-white/60 text-sm">{stat.description}</p>
    </div>
  )
}

export default function StatsSection() {
  const ref = useRef<HTMLElement>(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) setStarted(true) }),
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="relative py-20 overflow-hidden bg-brand-500 dark:bg-brand-600">
      {/* Blob decorations */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="blob absolute -top-20 -left-20 w-72 h-72 bg-white opacity-10" style={{ animationDuration: '12s' }} />
        <div className="blob blob-dark absolute -bottom-20 -right-20 w-80 h-80 bg-accent-500 opacity-20" style={{ animationDuration: '15s', animationDelay: '4s' }} />
        <div className="blob blob-alt absolute top-1/2 left-1/2 w-60 h-60 bg-purple-500 opacity-15" style={{ animationDuration: '10s', animationDelay: '2s' }} />
        {/* Subtle dot grid */}
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'radial-gradient(circle, white 1.5px, transparent 1.5px)', backgroundSize: '32px 32px' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Our impact in numbers
          </h2>
          <p className="text-white/70 mt-3 text-lg">Real outcomes that move the needle for organizations</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 rounded-2xl overflow-hidden">
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} shouldStart={started} />
          ))}
        </div>
      </div>
    </section>
  )
}
