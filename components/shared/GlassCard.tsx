import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export function GlassCard({ children, className, hover }: GlassCardProps) {
  return (
    <div
      className={cn(
        'glass rounded-xl p-6 transition-all duration-300',
        hover && 'hover:border-[var(--border-accent)] hover:scale-[1.02] hover:shadow-[var(--glow-blue)]',
        className
      )}
    >
      {children}
    </div>
  )
}
