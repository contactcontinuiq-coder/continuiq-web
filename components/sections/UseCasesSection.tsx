'use client'

import { motion } from 'framer-motion'
import {
  Users, Code2, Lightbulb, BarChart2, Shield, Building2,
} from 'lucide-react'
import { USE_CASES } from '@/lib/constants'
import { staggerContainer, fadeInUp } from '@/lib/animations'
import { GradientText } from '@/components/shared/GradientText'

const iconMap: Record<string, React.ReactNode> = {
  Users: <Users size={22} />,
  Code2: <Code2 size={22} />,
  Lightbulb: <Lightbulb size={22} />,
  BarChart2: <BarChart2 size={22} />,
  Shield: <Shield size={22} />,
  Building2: <Building2 size={22} />,
}

export function UseCasesSection() {
  return (
    <section id="use-cases" className="py-32 bg-[var(--bg-secondary)]">
      <div className="mx-auto max-w-[1280px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="inline-block rounded-full border border-[var(--border-accent)] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent-blue)]">
            Use Cases
          </span>
          <h2
            className="mt-4 text-4xl font-bold text-white sm:text-5xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Built for every team that{' '}
            <GradientText>can&apos;t afford to lose context</GradientText>
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {USE_CASES.map((uc) => (
            <motion.article
              key={uc.title}
              variants={fadeInUp}
              className="group relative overflow-hidden rounded-xl border border-[var(--border-subtle)] p-6 transition-all duration-300"
              style={{ background: 'var(--bg-elevated)' }}
              whileHover={{ scale: 1.02, boxShadow: 'var(--glow-blue)', borderColor: 'var(--border-accent)' }}
            >
              {/* Tag */}
              <span className="mb-4 inline-block rounded-md border border-[var(--border-accent)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-blue)]">
                {uc.tag}
              </span>

              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl text-[var(--accent-blue)]"
                style={{
                  background: 'linear-gradient(135deg, rgba(37,99,235,0.15), rgba(124,58,237,0.1))',
                }}
              >
                {iconMap[uc.icon]}
              </div>

              <h3
                className="mb-2 text-base font-semibold text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {uc.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {uc.description}
              </p>

              {/* Hover gradient border */}
              <div
                className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(37,99,235,0.07) 0%, transparent 70%)' }}
              />
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
