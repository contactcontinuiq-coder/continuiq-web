'use client'

import { motion } from 'framer-motion'
import { Scan, Database, TrendingUp } from 'lucide-react'
import { HOW_IT_WORKS } from '@/lib/constants'
import { GradientText } from '@/components/shared/GradientText'
import { staggerContainer, fadeInUp } from '@/lib/animations'

const iconMap: Record<string, React.ReactNode> = {
  Scan: <Scan size={28} />,
  Database: <Database size={28} />,
  TrendingUp: <TrendingUp size={28} />,
}

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-32 bg-[var(--bg-primary)]">
      <div className="mx-auto max-w-[1280px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="inline-block rounded-full border border-[var(--border-accent)] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent-blue)]">
            How It Works
          </span>
          <h2
            className="mt-4 text-4xl font-bold text-white sm:text-5xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            From chaos to <GradientText>continuity</GradientText> in three steps
          </h2>
        </motion.div>

        {/* Steps */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative grid grid-cols-1 gap-8 lg:grid-cols-3"
        >
          {/* Animated connector line (desktop) */}
          <ConnectorLine />

          {HOW_IT_WORKS.map((step, i) => (
            <motion.div
              key={step.step}
              variants={fadeInUp}
              className="relative flex flex-col items-center text-center"
            >
              {/* Step number */}
              <span
                className="mb-6 text-6xl font-bold opacity-10"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--accent-blue)' }}
              >
                {step.step}
              </span>

              {/* Icon circle */}
              <div
                className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl text-[var(--accent-blue)]"
                style={{
                  background: 'linear-gradient(135deg, rgba(37,99,235,0.15), rgba(124,58,237,0.1))',
                  border: '1px solid var(--border-accent)',
                  boxShadow: 'var(--glow-sm)',
                }}
              >
                {iconMap[step.icon]}
              </div>

              <h3
                className="mb-3 text-xl font-semibold text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function ConnectorLine() {
  return (
    <div className="pointer-events-none absolute left-0 right-0 top-[88px] hidden lg:block" aria-hidden="true">
      <svg className="h-6 w-full" viewBox="0 0 800 24" preserveAspectRatio="none">
        <path
          d="M 133 12 C 200 12 260 12 400 12 C 540 12 600 12 667 12"
          stroke="url(#connectorGrad)"
          strokeWidth="1.5"
          fill="none"
          strokeDasharray="6 4"
          style={{ animation: 'edge-flow 3s linear infinite' }}
        />
        <defs>
          <linearGradient id="connectorGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#7c3aed" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        {/* Moving dot */}
        <circle r="4" fill="#3b82f6">
          <animateMotion dur="3s" repeatCount="indefinite"
            path="M 133 12 C 200 12 260 12 400 12 C 540 12 600 12 667 12" />
        </circle>
      </svg>
    </div>
  )
}
