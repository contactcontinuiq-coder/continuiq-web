'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GradientText } from '@/components/shared/GradientText'
import { GridBackground } from '@/components/shared/GridBackground'

const tabs = ['Memory Graph', 'Automation', 'Analytics'] as const
type Tab = (typeof tabs)[number]

const tabContent: Record<Tab, React.ReactNode> = {
  'Memory Graph': <MemoryGraphView />,
  Automation: <AutomationView />,
  Analytics: <AnalyticsView />,
}

export function ProductVisualization() {
  const [activeTab, setActiveTab] = useState<Tab>('Memory Graph')

  return (
    <section className="relative overflow-hidden py-32 bg-[var(--bg-secondary)]">
      <GridBackground />
      {/* Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 opacity-20"
        style={{ background: 'radial-gradient(ellipse, rgba(37,99,235,0.4) 0%, transparent 60%)' }}
      />

      <div className="relative mx-auto max-w-[1280px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2
            className="text-4xl font-bold text-white sm:text-5xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Your operations, made{' '}
            <GradientText>permanently intelligent</GradientText>
          </h2>
        </motion.div>

        {/* Dashboard shell */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="overflow-hidden rounded-2xl border border-[var(--border-glass)]"
          style={{ background: 'var(--bg-elevated)' }}
        >
          {/* Window bar */}
          <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-6 py-3">
            <div className="h-3 w-3 rounded-full bg-red-500/70" />
            <div className="h-3 w-3 rounded-full bg-yellow-500/70" />
            <div className="h-3 w-3 rounded-full bg-green-500/70" />
            <span className="ml-4 flex-1 text-center text-xs text-[var(--text-muted)]">
              continuiq.app — Operational Intelligence Dashboard
            </span>
          </div>

          <div className="flex flex-col lg:flex-row" style={{ minHeight: 420 }}>
            {/* Sidebar */}
            <aside className="flex flex-row lg:flex-col gap-1 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] p-3 lg:w-48">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-lg px-3 py-2 text-left text-xs font-medium transition-all duration-200 ${
                    activeTab === tab
                      ? 'bg-gradient-to-r from-blue-600/20 to-violet-600/10 text-white border border-[var(--border-accent)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </aside>

            {/* Content area */}
            <div className="relative flex-1 overflow-hidden p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="h-full"
                >
                  {tabContent[activeTab]}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function MemoryGraphView() {
  const nodes = [
    { x: 50, y: 25, label: 'Q4 Strategy', size: 14 },
    { x: 20, y: 55, label: 'Sprint 42', size: 10 },
    { x: 80, y: 50, label: 'API Refactor', size: 10 },
    { x: 50, y: 75, label: 'Handoff Docs', size: 8 },
    { x: 30, y: 30, label: 'Decisions', size: 8 },
    { x: 70, y: 30, label: 'Incidents', size: 8 },
  ]
  const edges = [[0,1],[0,2],[0,4],[0,5],[1,3],[2,3]]

  return (
    <div className="relative h-64 lg:h-full">
      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
        Organizational Memory Graph
      </p>
      <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="nodeGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
        </defs>
        {edges.map(([a, b], i) => (
          <line key={i}
            x1={`${nodes[a].x}%`} y1={`${nodes[a].y}%`}
            x2={`${nodes[b].x}%`} y2={`${nodes[b].y}%`}
            stroke="rgba(37,99,235,0.3)" strokeWidth="0.5"
          />
        ))}
        {nodes.map((n, i) => (
          <g key={i}>
            <circle cx={`${n.x}%`} cy={`${n.y}%`} r={n.size / 10 + 1.5}
              fill="url(#nodeGrad)" opacity="0.8"
              style={{ animation: `node-pulse ${1.5 + i * 0.3}s ease-in-out infinite` }}
            />
            <text x={`${n.x}%`} y={`${n.y + 5}%`}
              textAnchor="middle" fontSize="2.5" fill="#94a3b8">
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}

function AutomationView() {
  const pipelines = [
    { name: 'Onboarding Flow', status: 'Running', progress: 72, color: '#2563eb' },
    { name: 'Sprint Handoff', status: 'Complete', progress: 100, color: '#10b981' },
    { name: 'Report Generation', status: 'Queued', progress: 0, color: '#7c3aed' },
    { name: 'Context Sync', status: 'Running', progress: 45, color: '#2563eb' },
  ]

  return (
    <div className="flex flex-col gap-4">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
        Active Automation Pipelines
      </p>
      {pipelines.map((p) => (
        <div key={p.name} className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-[var(--text-secondary)]">{p.name}</span>
            <span className="text-xs" style={{ color: p.color }}>{p.status}</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-white/5">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${p.progress}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
              className="h-full rounded-full"
              style={{ background: p.color }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

function AnalyticsView() {
  const bars = [40, 65, 55, 80, 70, 90, 85, 95, 75, 88, 92, 78]
  const labels = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
          Workflow Intelligence Score
        </p>
        <span className="text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>94.2</span>
      </div>
      <div className="flex items-end gap-1.5 h-32">
        {bars.map((h, i) => (
          <div key={i} className="flex flex-1 flex-col items-center gap-1">
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: 'easeOut' }}
              className="w-full rounded-sm"
              style={{
                background: h > 85
                  ? 'linear-gradient(180deg, #3b82f6, #7c3aed)'
                  : 'rgba(37,99,235,0.3)',
              }}
            />
            <span className="text-[8px] text-[var(--text-muted)]">{labels[i]}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
