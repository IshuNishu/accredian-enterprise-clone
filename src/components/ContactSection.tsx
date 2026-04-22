'use client'

import { useState } from 'react'
import { useReveal } from '@/hooks/useReveal'
import { ArrowRight, CheckCircle, Loader, Mail, Phone, MapPin } from 'lucide-react'

const orgSizes = ['1–50','51–200','201–500','500–1000','1000+']
const interests = ['Data & AI','Product Management','Full Stack Dev','Cloud & DevOps','Business Analytics','Custom Program']

export default function ContactSection() {
  const ref = useReveal()
  const [form, setForm] = useState({ name:'', email:'', company:'', phone:'', orgSize:'', interest:'', message:'' })
  const [status, setStatus] = useState<'idle'|'loading'|'success'|'error'>('idle')

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      setStatus(res.ok ? 'success' : 'error')
      if (res.ok) setForm({ name:'', email:'', company:'', phone:'', orgSize:'', interest:'', message:'' })
    } catch { setStatus('error') }
  }

  return (
    <section ref={ref} className="relative py-20 sm:py-24 bg-white dark:bg-gray-950 overflow-hidden" id="contact">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="blob w-60 h-60 sm:w-80 sm:h-80 bg-brand-500 opacity-[0.07] dark:opacity-[0.05]" style={{ top: '-40px', left: '-40px', animationDuration: '11s' }} />
        <div className="blob blob-dark w-56 h-56 sm:w-80 sm:h-80 bg-accent-500 opacity-[0.07] dark:opacity-[0.05]" style={{ bottom: '-40px', right: '-40px', animationDuration: '13s', animationDelay: '4s' }} />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="reveal space-y-6">
            <div className="space-y-3">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800">Get In Touch</span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-5xl font-bold text-gray-900 dark:text-white leading-tight">Ready to transform <span className="gradient-text">your workforce?</span></h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base leading-relaxed">Talk to our enterprise learning consultants. We&apos;ll design a strategy that delivers measurable ROI.</p>
            </div>
            <div className="space-y-4">
              {[
                { icon: '🎯', title: 'Free Skills Gap Analysis', desc: "We'll assess your team and identify key growth areas." },
                { icon: '📋', title: 'Custom Program Design',    desc: 'Get a tailored roadmap aligned with your business goals.' },
                { icon: '⚡', title: 'Go Live in 2 Weeks',       desc: 'From sign-off to first cohort in under 2 weeks.' },
              ].map(item => (
                <div key={item.title} className="flex gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-900/30 flex items-center justify-center text-lg flex-shrink-0">{item.icon}</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">{item.title}</h4>
                    <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-2.5 pt-3 border-t border-gray-100 dark:border-gray-800">
              {[{ icon: Mail, text: 'enterprise@accredian.com' },{ icon: Phone, text: '+91 98765 43210' },{ icon: MapPin, text: 'Gurugram, Haryana, India' }].map(item => (
                <div key={item.text} className="flex items-center gap-3 text-gray-600 dark:text-gray-400 text-xs sm:text-sm">
                  <item.icon size={15} className="text-brand-500 flex-shrink-0" />{item.text}
                </div>
              ))}
            </div>
          </div>
          <div className="reveal">
            {status === 'success' ? (
              <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-accent-500/20 flex items-center justify-center mx-auto"><CheckCircle size={28} className="text-accent-500" /></div>
                <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white">You&apos;re all set!</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Our enterprise team will reach out within 24 hours.</p>
                <button onClick={() => setStatus('idle')} className="px-6 py-2.5 rounded-xl bg-brand-500 text-white font-medium hover:bg-brand-600 transition-all btn-press text-sm">Submit Another</button>
              </div>
            ) : (
              <form onSubmit={submit} className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-6 sm:p-8 space-y-4 shadow-xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { k:'name',    label:'Full Name',   ph:'Rahul Sharma',       type:'text',  req:true },
                    { k:'email',   label:'Work Email',  ph:'rahul@company.com',  type:'email', req:true },
                    { k:'company', label:'Company',     ph:'Acme Corp',          type:'text',  req:true },
                    { k:'phone',   label:'Phone',       ph:'+91 98765 43210',    type:'tel',   req:false },
                  ].map(({ k, label, ph, type, req }) => (
                    <div key={k}>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}{req && ' *'}</label>
                      <input required={req} type={type} placeholder={ph} value={form[k as keyof typeof form]} onChange={set(k)} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-sm placeholder-gray-400 transition-all focus:border-brand-500" />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Organization Size</label>
                  <div className="flex flex-wrap gap-2">
                    {orgSizes.map(s => <button key={s} type="button" onClick={() => setForm(f => ({ ...f, orgSize: s }))} className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${form.orgSize === s ? 'bg-brand-500 border-brand-500 text-white' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-brand-400'}`}>{s} employees</button>)}
                  </div>
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Area of Interest</label>
                  <div className="flex flex-wrap gap-2">
                    {interests.map(i => <button key={i} type="button" onClick={() => setForm(f => ({ ...f, interest: i }))} className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${form.interest === i ? 'bg-accent-500 border-accent-500 text-white' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-accent-400'}`}>{i}</button>)}
                  </div>
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message</label>
                  <textarea rows={3} placeholder="Tell us about your L&D goals..." value={form.message} onChange={set('message')} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-sm placeholder-gray-400 transition-all focus:border-brand-500 resize-none" />
                </div>
                {status === 'error' && <p className="text-xs text-red-600 dark:text-red-400">Something went wrong. Please try again.</p>}
                <button type="submit" disabled={status === 'loading'} className="w-full py-3.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold flex items-center justify-center gap-2 transition-all btn-press disabled:opacity-70 shadow-lg text-sm sm:text-base">
                  {status === 'loading' ? <><Loader size={16} className="animate-spin" /> Sending...</> : <>Book Free Consultation <ArrowRight size={15} /></>}
                </button>
                <p className="text-xs text-center text-gray-400">By submitting, you agree to our Privacy Policy. No spam, ever.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}