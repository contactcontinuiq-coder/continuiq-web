'use client'

import { motion } from 'framer-motion'
import { GradientText } from '@/components/shared/GradientText'
import { GridBackground } from '@/components/shared/GridBackground'

export function CTASection() {
  return (
    <section
      id="get-started"
      className="relative overflow-hidden py-32"
      style={{ background: 'var(--bg-secondary)' }}
    >
      <GridBackground />

      {/* Background orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(37,99,235,0.5) 0%, rgba(124,58,237,0.3) 40%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="relative mx-auto max-w-[800px] px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent-cyan)]">
            <span aria-hidden="true">✦</span>
            Start Building Today
          </span>

          <h2
            className="mt-8 text-5xl font-bold text-white sm:text-6xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Build the Future of{' '}
            <GradientText>Continuous Intelligence</GradientText>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-lg text-[var(--text-secondary)] leading-relaxed">
            Join forward-thinking teams using Continuiq to preserve operational knowledge,
            automate workflows, and build AI infrastructure that never forgets.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="#signup"
              className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-4 text-base font-semibold text-white shadow-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(37,99,235,0.5)]"
            >
              Get Started Free →
            </a>
            <a
              href="#demo"
              className="rounded-xl border border-white/20 px-8 py-4 text-base font-semibold text-white transition-all duration-200 hover:border-white/40 hover:bg-white/5"
            >
              Book a Demo
            </a>
          </div>

          <p className="mt-6 text-xs text-[var(--text-muted)]">
            No credit card required · Enterprise plans available · SOC 2 ready
          </p>
        </motion.div>
      </div>
    </section>
  )
}
