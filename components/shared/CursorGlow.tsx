'use client'

import { useCursorGlow } from '@/hooks/useCursorGlow'

export function CursorGlow() {
  useCursorGlow()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 opacity-100 transition-opacity duration-300"
      style={{
        background:
          'radial-gradient(600px at var(--cursor-x) var(--cursor-y), rgba(37,99,235,0.06), transparent 70%)',
      }}
    />
  )
}
