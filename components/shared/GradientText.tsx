'use client'

import { cn } from '@/lib/utils'

interface GradientTextProps {
  children: React.ReactNode
  className?: string
  animate?: boolean
}

export function GradientText({ children, className, animate }: GradientTextProps) {
  return (
    <span
      className={cn('gradient-text', animate && 'animate-pulse', className)}
    >
      {children}
    </span>
  )
}
