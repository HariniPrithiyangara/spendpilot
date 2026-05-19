'use client'

import Link from 'next/link'
import { ArrowRight, Zap } from 'lucide-react'

export default function CTASection() {
  return (
    <section style={{ padding: '100px 24px', textAlign: 'center', position: 'relative' }}>
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        width: 600, height: 300,
        background: 'radial-gradient(ellipse, rgba(124,58,237,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{ maxWidth: '600px', margin: '0 auto', position: 'relative' }}>
        <h2 style={{
          fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 900, letterSpacing: '-0.04em',
          color: '#F1F5F9', marginBottom: 16, lineHeight: 1.05,
        }}>
          Start saving money on AI today.
        </h2>
        <p style={{ fontSize: '1.05rem', color: '#64748B', marginBottom: 36, lineHeight: 1.6 }}>
          Free forever. No login required. See your savings in 60 seconds.
        </p>
        <Link href="/assessment" style={{
          display: 'inline-flex', alignItems: 'center', gap: 10,
          background: 'linear-gradient(135deg, #7C3AED, #9333EA)',
          color: 'white', fontWeight: 700, borderRadius: 12,
          padding: '15px 36px', textDecoration: 'none', fontSize: '1.05rem',
          boxShadow: '0 8px 32px rgba(124,58,237,0.4)',
          transition: 'all 0.2s ease',
        }}>
          <Zap size={18} />
          Run Free Audit — 60 seconds
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  )
}
