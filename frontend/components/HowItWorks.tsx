'use client'

import { Search, BarChart3, FileText } from 'lucide-react'

const STEPS = [
  {
    num: 1,
    icon: <Search size={22} color="#7C3AED" />,
    title: 'Add your AI tools',
    description: 'Select the AI subscriptions and APIs your company currently uses. Enter your plan, seats, and current monthly spend.',
    accent: '#7C3AED',
  },
  {
    num: 2,
    icon: <BarChart3 size={22} color="#9333EA" />,
    title: 'Analyze subscriptions',
    description: 'Tell us how many seats and what plans you\'re currently paying for. Our engine cross-checks against all official pricing tiers.',
    accent: '#9333EA',
  },
  {
    num: 3,
    icon: <FileText size={22} color="#10B981" />,
    title: 'Receive optimization report',
    description: 'Get an actionable, personalized report on exactly how to reduce your spend — with specific numbers and next steps.',
    accent: '#10B981',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" style={{ padding: '100px 24px', position: 'relative' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <p style={{ fontSize: '0.75rem', color: '#7C3AED', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>
            How It Works
          </p>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 800, letterSpacing: '-0.03em', color: '#F1F5F9', marginBottom: 14 }}>
            Three simple steps to stop wasting money
          </h2>
          <p style={{ fontSize: '1.05rem', color: '#64748B', maxWidth: 480, margin: '0 auto' }}>
            No integrations. No API keys. Just your current subscriptions.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }} className="how-grid">
          {STEPS.map((step, i) => (
            <div key={step.num} style={{ position: 'relative' }}>
              {/* Connector line */}
              {i < STEPS.length - 1 && (
                <div style={{
                  position: 'absolute',
                  top: 28,
                  right: -12,
                  width: 24,
                  height: 1,
                  background: 'linear-gradient(90deg, #1E2535, transparent)',
                  zIndex: 1,
                }} className="step-connector" />
              )}

              <div style={{
                background: '#12151C',
                border: '1px solid #1E2535',
                borderRadius: 14,
                padding: 28,
                height: '100%',
                transition: 'all 0.25s ease',
                cursor: 'default',
              }}
                onMouseOver={(e) => {
                  const el = e.currentTarget
                  el.style.borderColor = step.accent
                  el.style.boxShadow = `0 0 0 1px ${step.accent}20, 0 8px 32px rgba(0,0,0,0.3)`
                  el.style.transform = 'translateY(-3px)'
                }}
                onMouseOut={(e) => {
                  const el = e.currentTarget
                  el.style.borderColor = '#1E2535'
                  el.style.boxShadow = 'none'
                  el.style.transform = 'none'
                }}
              >
                {/* Step number + icon */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                  <div style={{
                    width: 44, height: 44,
                    background: `${step.accent}18`,
                    border: `1px solid ${step.accent}30`,
                    borderRadius: 10,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {step.icon}
                  </div>
                  <div style={{
                    width: 26, height: 26,
                    background: '#0E1117',
                    border: '1px solid #1E2535',
                    borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.75rem', fontWeight: 700, color: '#64748B',
                  }}>
                    {step.num}
                  </div>
                </div>

                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#F1F5F9', marginBottom: 10, letterSpacing: '-0.02em' }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '0.875rem', color: '#64748B', lineHeight: 1.65 }}>
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .how-grid { grid-template-columns: 1fr !important; }
          .step-connector { display: none !important; }
        }
      `}</style>
    </section>
  )
}
