'use client'

import { motion } from 'framer-motion'
import {
  GitBranch, Brain, Zap, BarChart3, Network, Activity,
} from 'lucide-react'
import { FEATURES } from '@/lib/constants'
import { staggerContainer, fadeInUp } from '@/lib/animations'
import { GradientText } from '@/components/shared/GradientText'

const iconMap: Record<string, React.ReactNode> = {
  GitBranch: <GitBranch size={24} />,
  Brain: <Brain size={24} />,
  Zap: <Zap size={24} />,
  BarChart3: <BarChart3 size={24} />,
  Network: <Network size={24} />,
  Activity: <Activity size={24} />,
}

export function FeaturesSection() {
  return (
    <section id="features" className="py-32 bg-[var(--bg-primary)]">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-block rounded-full border border-[var(--border-accent)] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent-blue)]">
            Features
          </span>
          <h2
            className="mt-4 text-4xl font-bold text-white sm:text-5xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Everything your organization needs to{' '}
            <GradientText>never lose context</GradientText> again
          </h2>
          <p className="mt-4 text-[var(--text-secondary)]">
            Six powerful systems working in concert to preserve, automate, and evolve your
            operational intelligence.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {FEATURES.map((feature) => (
            <motion.article
              key={feature.id}
              variants={fadeInUp}
              className="group relative rounded-xl border border-[var(--border-subtle)] p-6 transition-all duration-300"
              style={{ background: 'var(--bg-elevated)' }}
              whileHover={{ scale: 1.02, borderColor: 'var(--border-accent)' }}
            >
              {/* Hover glow */}
              <div className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(37,99,235,0.08) 0%, transparent 60%)' }}
              />

              {/* Icon */}
              <div
                className="relative mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl text-[var(--accent-blue)]"
                style={{
                  background: 'linear-gradient(135deg, rgba(37,99,235,0.15), rgba(124,58,237,0.1))',
                  boxShadow: 'var(--glow-sm)',
                }}
              >
                {iconMap[feature.icon]}
              </div>

              <h3
                className="mb-2 text-base font-semibold text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {feature.description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
