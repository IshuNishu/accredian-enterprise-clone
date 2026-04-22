'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Sun, Moon, ChevronDown } from 'lucide-react'
import { useTheme } from './ThemeProvider'

const navLinks = [
  { label: 'Solutions', href: '#solutions', children: ['Learning Paths', 'Certifications', 'Live Mentoring'] },
  { label: 'Programs', href: '#programs' },
  { label: 'Partners', href: '#partners' },
  { label: 'Success Stories', href: '#success' },
  { label: 'Pricing', href: '#pricing' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setIsOpen(false)
    setOpenDropdown(null)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 nav-blur
        ${scrolled
          ? 'bg-white/80 dark:bg-gray-950/80 shadow-sm border-b border-gray-200/50 dark:border-gray-800/50'
          : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-white font-bold text-sm font-display shadow-lg group-hover:scale-105 transition-transform">
              A
            </div>
            <span className="font-display font-700 text-xl text-gray-900 dark:text-white tracking-tight">
              Accredian<span className="text-brand-500">.</span>
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div key={link.label} className="relative">
                <button
                  onClick={() => {
                    if (link.children) {
                      setOpenDropdown(openDropdown === link.label ? null : link.label)
                    } else {
                      handleNavClick(link.href)
                    }
                  }}
                  className="flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-gray-100/70 dark:hover:bg-gray-800/70 transition-all"
                >
                  {link.label}
                  {link.children && <ChevronDown size={14} className={`transition-transform ${openDropdown === link.label ? 'rotate-180' : ''}`} />}
                </button>
                {link.children && openDropdown === link.label && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-200/60 dark:border-gray-700/60 overflow-hidden">
                    {link.children.map((child) => (
                      <button
                        key={child}
                        onClick={() => setOpenDropdown(null)}
                        className="block w-full text-left px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-brand-50 dark:hover:bg-gray-800 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                      >
                        {child}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              onClick={() => handleNavClick('#contact')}
              className="hidden sm:flex items-center gap-2 px-5 py-2 rounded-lg border border-brand-500 text-brand-600 dark:text-brand-400 text-sm font-medium hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-all btn-press"
            >
              Contact Us
            </button>

            <button
              onClick={() => handleNavClick('#contact')}
              className="hidden sm:flex items-center gap-2 px-5 py-2 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium shadow-md hover:shadow-brand-500/30 transition-all btn-press"
            >
              Get Started
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-white/95 dark:bg-gray-950/95 border-t border-gray-200/50 dark:border-gray-800/50 px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <div key={link.label}>
              <button
                onClick={() => handleNavClick(link.href)}
                className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-brand-50 dark:hover:bg-gray-800 hover:text-brand-600 transition-all"
              >
                {link.label}
              </button>
              {link.children && (
                <div className="ml-4 space-y-1">
                  {link.children.map((child) => (
                    <button
                      key={child}
                      onClick={() => setIsOpen(false)}
                      className="w-full text-left px-4 py-2 rounded-lg text-xs text-gray-500 dark:text-gray-400 hover:text-brand-600 transition-colors"
                    >
                      {child}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="pt-3 flex flex-col gap-2">
            <button
              onClick={() => handleNavClick('#contact')}
              className="w-full px-5 py-2.5 rounded-lg border border-brand-500 text-brand-600 dark:text-brand-400 text-sm font-medium hover:bg-brand-50 transition-all"
            >
              Contact Us
            </button>
            <button
              onClick={() => handleNavClick('#contact')}
              className="w-full px-5 py-2.5 rounded-lg bg-brand-500 text-white text-sm font-medium hover:bg-brand-600 transition-all"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
