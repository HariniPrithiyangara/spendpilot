'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Zap, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'all 0.3s ease',
        background: scrolled
          ? 'rgba(8, 10, 15, 0.95)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid #1E2535' : '1px solid transparent',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
          {/* Logo */}
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: 32, height: 32,
              background: 'linear-gradient(135deg, #7C3AED, #9333EA)',
              borderRadius: 8,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Zap size={16} color="white" fill="white" />
            </div>
            <span style={{ fontWeight: 700, fontSize: '1.05rem', color: '#F1F5F9', letterSpacing: '-0.02em' }}>
              SpendPilot
            </span>
            <span style={{
              fontSize: '0.65rem', fontWeight: 700, color: '#7C3AED',
              background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.3)',
              borderRadius: 100, padding: '2px 7px', letterSpacing: '0.05em',
            }}>
              AI
            </span>
          </Link>

          {/* Desktop Nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }} className="hidden md:flex">
            <NavLink href="/#how-it-works">How it works</NavLink>
            <NavLink href="/#pricing-transparency">Pricing data</NavLink>
            <NavLink href="/#faq">FAQ</NavLink>
          </div>

          {/* CTA */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              onClick={() => router.push('/assessment')}
              style={{
                background: 'linear-gradient(135deg, #7C3AED, #9333EA)',
                color: 'white',
                fontWeight: 600,
                borderRadius: 8,
                padding: '8px 20px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '0.875rem',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.boxShadow = '0 0 20px rgba(124,58,237,0.4)'
                e.currentTarget.style.transform = 'translateY(-1px)'
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.boxShadow = 'none'
                e.currentTarget.style.transform = 'none'
              }}
            >
              <Zap size={14} />
              Start Free Audit
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{
                background: 'none',
                border: '1px solid #1E2535',
                borderRadius: 8,
                padding: '7px',
                cursor: 'pointer',
                color: '#94A3B8',
                display: 'flex',
                alignItems: 'center',
              }}
              className="md:hidden"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div style={{
            padding: '16px 0 20px',
            borderTop: '1px solid #1E2535',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
          }}>
            {[
              { href: '/#how-it-works', label: 'How it works' },
              { href: '/#pricing-transparency', label: 'Pricing data' },
              { href: '/#faq', label: 'FAQ' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  color: '#94A3B8',
                  textDecoration: 'none',
                  padding: '10px 8px',
                  borderRadius: 8,
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  transition: 'all 0.15s ease',
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      style={{
        color: '#94A3B8',
        textDecoration: 'none',
        fontSize: '0.9rem',
        fontWeight: 500,
        transition: 'color 0.15s ease',
        letterSpacing: '-0.01em',
      }}
      onMouseOver={(e) => (e.currentTarget.style.color = '#F1F5F9')}
      onMouseOut={(e) => (e.currentTarget.style.color = '#94A3B8')}
    >
      {children}
    </a>
  )
}
