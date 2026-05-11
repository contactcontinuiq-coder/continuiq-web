'use client'

import { motion } from 'framer-motion'
import { AnimatedCounter } from '@/components/shared/AnimatedCounter'
import { GlassCard } from '@/components/shared/GlassCard'
import { METRICS, LOGO_STRIP } from '@/lib/constants'
import { staggerContainer, fadeInUp } from '@/lib/animations'

export function TrustSection() {
  const doubled = [...LOGO_STRIP, ...LOGO_STRIP]

  return (
    <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Metric cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {METRICS.map((m) => (
            <motion.div key={m.label} variants={fadeInUp}>
              <GlassCard className="text-center">
                <p
                  className="text-3xl font-bold text-white sm:text-4xl"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  <AnimatedCounter value={m.value} suffix={m.suffix} />
                </p>
                <p className="mt-2 text-xs text-[var(--text-muted)] uppercase tracking-widest">
                  {m.label}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Logo strip */}
        <div className="mt-16 overflow-hidden">
          <p className="mb-6 text-center text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
            Trusted by teams at
          </p>
          <div className="flex" aria-hidden="true">
            <div className="animate-marquee flex shrink-0 items-center gap-12 pr-12">
              {doubled.map((name, i) => (
                <span
                  key={i}
                  className="whitespace-nowrap text-sm font-semibold text-[var(--text-muted)] opacity-60 transition-opacity hover:opacity-100"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
