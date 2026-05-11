'use client'

import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { ParticleField } from '@/components/shared/ParticleField'
import { GridBackground } from '@/components/shared/GridBackground'

const bezier = [0.22, 1, 0.36, 1] as [number, number, number, number]

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 1.2 + i * 0.1, duration: 0.5, ease: bezier },
  }),
}

const headline = ['Persistent', 'Intelligence', 'for', 'Modern', 'Work']

export function HeroSection() {
  return (
    <section
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden"
      style={{ background: 'var(--gradient-hero)' }}
    >
      {/* Background layers */}
      {/* Orb left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-10%] top-1/2 h-[800px] w-[800px] -translate-y-1/2 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(37,99,235,0.15) 0%, transparent 70%)',
        }}
      />
      {/* Orb right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-5%] top-1/3 h-[600px] w-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(124,58,237,0.10) 0%, transparent 70%)',
        }}
      />

      <GridBackground />

      {/* Particles */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="absolute inset-0"
      >
        <ParticleField />
      </motion.div>

      {/* AI Network graph */}
      <AIGraph />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[1280px] px-6 text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.5 }}
        >
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent-cyan)]">
            <span aria-hidden="true">✦</span>
            Introducing Persistent Work Intelligence
          </span>
        </motion.div>

        {/* Headline */}
        <h1 className="mt-8 font-bold leading-tight text-white" style={{ fontFamily: 'var(--font-display)' }}>
          <div className="flex flex-wrap justify-center gap-x-4 text-5xl sm:text-6xl lg:text-7xl xl:text-8xl">
            {headline.map((word, i) => (
              <motion.span
                key={word + i}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={wordVariants}
                className={i === 1 ? 'gradient-text' : ''}
              >
                {word}
              </motion.span>
            ))}
          </div>
        </h1>

        {/* Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="mx-auto mt-8 max-w-2xl text-lg text-[var(--text-secondary)] leading-relaxed sm:text-xl"
        >
          AI-powered workflow continuity, operational memory, and intelligent automation
          infrastructure for modern organizations.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.8, duration: 0.5 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <a
            href="#get-started"
            className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-4 text-base font-semibold text-white shadow-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(37,99,235,0.4)]"
          >
            Get Started →
          </a>
          <a
            href="#demo"
            className="rounded-xl border border-white/20 px-8 py-4 text-base font-semibold text-white transition-all duration-200 hover:border-white/40 hover:bg-white/5"
          >
            Book Demo
          </a>
        </motion.div>

        {/* Social proof */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.0, duration: 0.6 }}
          className="mt-8 text-xs text-[var(--text-muted)]"
        >
          Backed by forward-thinking teams at{' '}
          <span className="text-[var(--text-secondary)]">Stripe · Vercel · Linear · Notion</span>
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        aria-hidden="true"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="h-2 w-1 rounded-full bg-white/40"
          />
        </div>
      </motion.div>
    </section>
  )
}

function AIGraph() {
  const nodes = [
    { x: 20, y: 30 }, { x: 50, y: 15 }, { x: 80, y: 25 },
    { x: 30, y: 60 }, { x: 65, y: 55 }, { x: 15, y: 75 }, { x: 85, y: 70 },
  ]
  const edges = [
    [0, 1], [1, 2], [0, 3], [1, 4], [2, 4], [3, 4], [3, 5], [4, 6],
  ]

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={`${nodes[a].x}%`} y1={`${nodes[a].y}%`}
          x2={`${nodes[b].x}%`} y2={`${nodes[b].y}%`}
          stroke="url(#edgeGrad)"
          strokeWidth="0.3"
          strokeDasharray="4 2"
          style={{ animation: `edge-flow ${2 + i * 0.3}s linear infinite alternate` }}
        />
      ))}
      {nodes.map((n, i) => (
        <circle
          key={i}
          cx={`${n.x}%`}
          cy={`${n.y}%`}
          r="0.8"
          fill="#3b82f6"
          style={{ animation: `node-pulse ${1.5 + i * 0.2}s ease-in-out infinite` }}
        />
      ))}
      <defs>
        <linearGradient id="edgeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
    </svg>
  )
}
