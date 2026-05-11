export interface Feature {
  id: number
  title: string
  icon: string
  description: string
}

export interface Metric {
  value: string
  suffix: string
  label: string
}

export interface Testimonial {
  quote: string
  name: string
  role: string
  company: string
  initials: string
}

export interface UseCase {
  icon: string
  title: string
  description: string
  tag: string
}

export interface NavLink {
  label: string
  href: string
}
