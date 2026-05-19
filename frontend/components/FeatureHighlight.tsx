'use client'

import { Eye, TrendingDown, Target, CheckCircle } from 'lucide-react'

export default function FeatureHighlight() {
  return (
    <section style={{ padding: '100px 24px', position: 'relative' }}>
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        width: 600, height: 300,
        background: 'radial-gradient(ellipse, rgba(124,58,237,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }} className="feature-grid">
          {/* Left: Copy */}
          <div>
            <p style={{ fontSize: '0.75rem', color: '#7C3AED', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 14 }}>
              Why SpendPilot
            </p>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, color: '#F1F5F9', marginBottom: 20 }}>
              See the invisible waste.
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#64748B', lineHeight: 1.7, marginBottom: 32 }}>
              Most startups pay for ghost seats, redundant tools, and overpriced enterprise tiers.
              We visualize exactly where your money goes and how to get it back.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                { icon: <Target size={16} />, text: 'Identify inactive seats automatically' },
                { icon: <TrendingDown size={16} />, text: 'Compare your plans against optimal tiers' },
                { icon: <CheckCircle size={16} />, text: 'Actionable steps to downgrade without disruption' },
                { icon: <Eye size={16} />, text: 'Side-by-side alternative tool comparisons' },
              ].map((item) => (
                <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 8,
                    background: 'rgba(16,185,129,0.1)',
                    border: '1px solid rgba(16,185,129,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#10B981', flexShrink: 0,
                  }}>
                    {item.icon}
                  </div>
                  <span style={{ fontSize: '0.9rem', color: '#94A3B8', fontWeight: 500 }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual */}
          <div>
            <SpendComparisonCard />
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .feature-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  )
}

function SpendComparisonCard() {
  const bars = [
    { label: 'Before Audit', value: 420, max: 420, color: '#EF4444', suffix: '/mo' },
    { label: 'After Optimization', value: 249, max: 420, color: '#10B981', suffix: '/mo' },
  ]

  return (
    <div style={{
      background: '#12151C',
      border: '1px solid #1E2535',
      borderRadius: 16,
      padding: 28,
      boxShadow: '0 24px 48px rgba(0,0,0,0.4)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#F1F5F9' }}>Spend Overview</h3>
        <div style={{
          background: 'rgba(16,185,129,0.12)',
          border: '1px solid rgba(16,185,129,0.25)',
          borderRadius: 100, padding: '3px 10px',
          fontSize: '0.72rem', color: '#10B981', fontWeight: 700,
        }}>
          -41% Reduction
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {bars.map((bar) => (
          <div key={bar.label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: '0.82rem', color: '#64748B', fontWeight: 500 }}>{bar.label}</span>
              <span style={{ fontSize: '0.9rem', color: bar.color, fontWeight: 700 }}>
                ${bar.value}{bar.suffix}
              </span>
            </div>
            <div style={{ height: 8, background: '#1C2030', borderRadius: 4 }}>
              <div style={{
                height: '100%',
                width: `${(bar.value / bar.max) * 100}%`,
                background: bar.color,
                borderRadius: 4,
                transition: 'width 1s ease',
              }} />
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {[
          { label: 'ChatGPT', status: 'Overprovisioned', color: '#EF4444' },
          { label: 'Cursor', status: 'Right-sized', color: '#10B981' },
          { label: 'Copilot', status: 'Redundant', color: '#F59E0B' },
          { label: 'Claude', status: 'Downgrade available', color: '#7C3AED' },
        ].map((item) => (
          <div key={item.label} style={{
            background: '#0E1117',
            border: '1px solid #1E2535',
            borderRadius: 8, padding: '10px 12px',
          }}>
            <p style={{ fontSize: '0.8rem', color: '#94A3B8', fontWeight: 600 }}>{item.label}</p>
            <p style={{ fontSize: '0.72rem', color: item.color, fontWeight: 500, marginTop: 2 }}>{item.status}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
