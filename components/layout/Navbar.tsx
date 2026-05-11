'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { NAV_LINKS } from '@/lib/constants'
import { GradientText } from '@/components/shared/GradientText'
import { cn } from '@/lib/utils'

export function Navbar() {
  const scrolled = useScrollAnimation(60)
  const [open, setOpen] = useState(false)

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'glass border-b border-[var(--border-glass)]'
          : 'bg-transparent border-b border-transparent'
      )}
    >
      <nav
        className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-4"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 focus-visible:outline-none">
          <span
            className="font-[var(--font-display)] text-xl font-bold tracking-tight text-white transition-all duration-300 hover:gradient-text"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Continuiq
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-8" role="list">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#demo"
            className="rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:border-white/40 hover:bg-white/5"
          >
            Book Demo
          </a>
          <a
            href="#get-started"
            className="rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-sm font-medium text-white shadow-lg transition-all duration-200 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:scale-[1.02]"
          >
            Get Started →
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="flex lg:hidden items-center justify-center rounded-lg border border-white/10 p-2 text-white"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[65px] z-40 flex flex-col gap-6 bg-[var(--bg-primary)] px-6 py-8 lg:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
              className="flex flex-col gap-4"
              role="list"
            >
              {NAV_LINKS.map((link) => (
                <motion.li
                  key={link.label}
                  variants={{ hidden: { opacity: 0, x: -16 }, visible: { opacity: 1, x: 0 } }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-2 text-lg font-medium text-[var(--text-secondary)] hover:text-white"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
            <div className="flex flex-col gap-3 pt-4 border-t border-[var(--border-subtle)]">
              <a
                href="#demo"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-white/20 px-4 py-3 text-center text-sm font-medium text-white"
              >
                Book Demo
              </a>
              <a
                href="#get-started"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-3 text-center text-sm font-medium text-white"
              >
                Get Started →
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
