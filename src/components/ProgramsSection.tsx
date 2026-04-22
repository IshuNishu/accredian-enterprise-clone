'use client'

import { useEffect, useRef, useState } from 'react'
import { Clock, Users, Award, ArrowRight, TrendingUp } from 'lucide-react'

const categories = ['All', 'Data & AI', 'Product', 'Technology', 'Business']

const programs = [
  {
    category: 'Data & AI',
    title: 'Data Science & Machine Learning',
    duration: '6 months',
    learners: '12,000+',
    level: 'Intermediate',
    cert: 'IIM Certified',
    description: 'End-to-end DS training covering Python, ML algorithms, deep learning, and MLOps for real-world deployment.',
    tag: 'Most Popular',
    tagColor: 'bg-brand-500',
    icon: '🤖',
  },
  {
    category: 'Data & AI',
    title: 'Generative AI for Business',
    duration: '3 months',
    learners: '8,500+',
    level: 'Beginner',
    cert: 'IIT Certified',
    description: 'Practical GenAI skills: prompt engineering, LLM integration, and building AI-powered workflows.',
    tag: 'Trending',
    tagColor: 'bg-accent-500',
    icon: '✨',
  },
  {
    category: 'Product',
    title: 'Product Management Excellence',
    duration: '4 months',
    learners: '6,200+',
    level: 'Intermediate',
    cert: 'ISB Certified',
    description: 'Full product lifecycle from discovery to growth — strategy, metrics, roadmapping, and stakeholder management.',
    tag: 'New',
    tagColor: 'bg-purple-500',
    icon: '🎯',
  },
  {
    category: 'Technology',
    title: 'Full Stack Development',
    duration: '5 months',
    learners: '9,800+',
    level: 'Beginner',
    cert: 'Accredian Certified',
    description: 'From HTML to deploying production apps with React, Node.js, databases, and cloud platforms.',
    tag: '',
    tagColor: '',
    icon: '💻',
  },
  {
    category: 'Business',
    title: 'Business Analytics & Strategy',
    duration: '4 months',
    learners: '5,400+',
    level: 'Intermediate',
    cert: 'IIM Certified',
    description: 'Data-driven decision making, Excel, SQL, Tableau, and business intelligence for managers.',
    tag: '',
    tagColor: '',
    icon: '📊',
  },
  {
    category: 'Technology',
    title: 'Cloud Architecture (AWS/Azure)',
    duration: '3 months',
    learners: '4,200+',
    level: 'Advanced',
    cert: 'AWS Partner',
    description: 'Design, deploy, and manage scalable cloud infrastructure with industry best practices.',
    tag: 'Hot',
    tagColor: 'bg-rose-500',
    icon: '☁️',
  },
]

export default function ProgramsSection() {
  const ref = useRef<HTMLElement>(null)
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? programs : programs.filter(p => p.category === active)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(r => observer.observe(r))
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="relative py-24 bg-gray-50 dark:bg-gray-900/50" id="programs">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="blob absolute -top-20 left-1/2 w-96 h-96 bg-purple-500 opacity-[0.08] dark:opacity-[0.05]" style={{ animationDuration: '11s', animationDelay: '2s' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="reveal text-center max-w-3xl mx-auto mb-10 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-accent-500/10 text-accent-700 dark:text-accent-400 border border-accent-200 dark:border-accent-800">
            Programs
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
            World-class programs for <span className="gradient-text">every function</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            30+ programs designed with industry leaders to bridge the skills gap in your organization.
          </p>
        </div>

        {/* Category tabs */}
        <div className="reveal flex flex-wrap justify-center gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 btn-press ${
                active === cat
                  ? 'bg-brand-500 text-white shadow-md shadow-brand-500/30'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:border-brand-400 hover:text-brand-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Programs grid */}
        <div className="reveal stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((program) => (
            <div
              key={program.title}
              className="card-hover group relative bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden hover:border-brand-300 dark:hover:border-brand-700 transition-all"
            >
              {program.tag && (
                <div className={`absolute top-4 right-4 ${program.tagColor} text-white text-xs font-semibold px-2.5 py-1 rounded-full`}>
                  {program.tag}
                </div>
              )}
              <div className="p-6 space-y-4">
                <div className="text-3xl">{program.icon}</div>
                <div>
                  <span className="text-xs font-medium text-brand-600 dark:text-brand-400 uppercase tracking-wide">{program.category}</span>
                  <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mt-1 leading-snug">{program.title}</h3>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{program.description}</p>
                <div className="flex flex-wrap gap-3 text-xs text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1"><Clock size={12} />{program.duration}</span>
                  <span className="flex items-center gap-1"><Users size={12} />{program.learners}</span>
                  <span className="flex items-center gap-1"><TrendingUp size={12} />{program.level}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-amber-600 dark:text-amber-400">
                    <Award size={13} /> {program.cert}
                  </div>
                  <button className="flex items-center gap-1 text-xs font-semibold text-brand-600 dark:text-brand-400 group-hover:gap-2 transition-all">
                    Learn more <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal text-center mt-10">
          <button className="px-8 py-3 rounded-xl border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition-all btn-press">
            View All 30+ Programs
          </button>
        </div>
      </div>
    </section>
  )
}
