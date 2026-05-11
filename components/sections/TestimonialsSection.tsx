'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { TESTIMONIALS } from '@/lib/constants'
import { staggerContainer, fadeInUp } from '@/lib/animations'
import { GradientText } from '@/components/shared/GradientText'

export function TestimonialsSection() {
  return (
    <section className="py-32 bg-[var(--bg-primary)]">
      <div className="mx-auto max-w-[1280px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2
            className="text-4xl font-bold text-white sm:text-5xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Trusted by operators who <GradientText>move fast</GradientText>
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start"
        >
          {TESTIMONIALS.map((t, i) => (
            <motion.article
              key={t.name}
              variants={fadeInUp}
              className="glass rounded-2xl p-6"
              style={{
                marginTop: i === 1 ? '-16px' : i === 2 ? '-8px' : '0px',
              }}
            >
              {/* Stars */}
              <div className="mb-4 flex gap-1" aria-label="5 stars">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} size={14} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="mb-6 text-sm leading-relaxed text-[var(--text-secondary)]">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                  style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}
                  aria-hidden="true"
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">{t.role}</p>
                  <span className="mt-0.5 inline-block rounded-sm border border-[var(--border-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--text-muted)]">
                    {t.company}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
