'use client'

import { Zap } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid #1E2535',
      padding: '32px 24px',
      background: '#080A0F',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 24, height: 24, borderRadius: 6,
            background: 'linear-gradient(135deg, #7C3AED, #9333EA)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Zap size={12} color="white" fill="white" />
          </div>
          <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#F1F5F9' }}>SpendPilot</span>
        </div>
        <p style={{ fontSize: '0.78rem', color: '#374151' }}>
          © 2025 SpendPilot · Powered by Credex · Pricing verified weekly
        </p>
        <div style={{ display: 'flex', gap: 20 }}>
          {['Privacy', 'Terms', 'Pricing Data'].map(item => (
            <a
              key={item}
              href="#"
              style={{ fontSize: '0.78rem', color: '#374151', textDecoration: 'none', transition: 'color 0.15s ease' }}
              onMouseOver={(e) => (e.currentTarget.style.color = '#94A3B8')}
              onMouseOut={(e) => (e.currentTarget.style.color = '#374151')}
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
