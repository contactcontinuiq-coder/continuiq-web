'use client'

import { useEffect, useRef, useState } from 'react'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'

interface AnimatedCounterProps {
  value: string
  suffix: string
  duration?: number
}

export function AnimatedCounter({ value, suffix, duration = 2000 }: AnimatedCounterProps) {
  const { ref, isIntersecting } = useIntersectionObserver()
  const [display, setDisplay] = useState('0')
  const started = useRef(false)

  useEffect(() => {
    if (!isIntersecting || started.current) return
    started.current = true

    const numericValue = parseFloat(value.replace(/,/g, ''))
    const isDecimal = value.includes('.')
    const start = performance.now()

    const tick = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = numericValue * eased

      if (numericValue >= 1000) {
        setDisplay(Math.round(current).toLocaleString())
      } else if (isDecimal) {
        setDisplay(current.toFixed(1))
      } else {
        setDisplay(Math.round(current).toString())
      }

      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [isIntersecting, value, duration])

  return (
    <span ref={ref as React.RefObject<HTMLSpanElement>}>
      {display}{suffix}
    </span>
  )
}
