import { ExternalLink } from 'lucide-react'

const columns = [
  {
    heading: 'Product',
    links: ['Features', 'Changelog', 'Roadmap', 'Pricing', 'Status'],
  },
  {
    heading: 'Company',
    links: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  },
  {
    heading: 'Resources',
    links: ['Docs', 'API Reference', 'Integrations', 'Case Studies', 'Security'],
  },
  {
    heading: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'DPA'],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="mx-auto max-w-[1280px] px-6 py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
            <span
              className="text-xl font-bold text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Continuiq
            </span>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              The infrastructure layer for persistent work intelligence.
            </p>
            <a
              href="mailto:contactcontinuiq@gmail.com"
              className="text-sm text-[var(--text-secondary)] transition-colors hover:text-white break-all"
            >
              contactcontinuiq@gmail.com
            </a>
            <div className="flex items-center gap-3">
              {[
                { label: 'Twitter / X', href: '#' },
                { label: 'LinkedIn', href: '#' },
                { label: 'GitHub', href: '#' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="rounded-lg border border-[var(--border-subtle)] p-2 text-[var(--text-muted)] transition-colors hover:border-[var(--border-glass)] hover:text-white"
                >
                  <ExternalLink size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.heading} className="flex flex-col gap-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                {col.heading}
              </h3>
              <ul className="flex flex-col gap-2" role="list">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href={link === 'Contact' ? 'mailto:contactcontinuiq@gmail.com' : '#'}
                      className="text-sm text-[var(--text-secondary)] transition-colors hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-8 text-center sm:flex-row sm:justify-between">
          <p className="text-xs text-[var(--text-muted)]">
            © 2025 Continuiq, Inc. · All rights reserved
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            Made with ♥ for persistent intelligence
          </p>
        </div>
      </div>
    </footer>
  )
}
