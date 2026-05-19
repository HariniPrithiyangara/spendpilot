'use client'

import { useRouter } from 'next/navigation'
import { ArrowRight, Sparkles, TrendingDown, Shield } from 'lucide-react'

const TOOL_LOGOS = ['ChatGPT', 'Claude', 'Cursor', 'Copilot', 'Gemini', 'OpenAI']

export default function Hero() {
  const router = useRouter()

  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '80px',
      }}
    >
      {/* Background grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(30, 37, 53, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(30, 37, 53, 0.3) 1px, transparent 1px)',
        backgroundSize: '44px 44px',
        maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)',
      }} />

      {/* Glow orbs */}
      <div style={{
        position: 'absolute', top: '15%', left: '10%',
        width: 500, height: 500,
        background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '20%', right: '5%',
        width: 400, height: 400,
        background: 'radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 24px', width: '100%', position: 'relative' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}
          className="hero-grid">
          {/* Left: Copy */}
          <div>
            {/* Badge */}
            <div style={{ marginBottom: 24, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                background: 'rgba(124,58,237,0.12)',
                border: '1px solid rgba(124,58,237,0.25)',
                borderRadius: 100, padding: '5px 14px',
                fontSize: '0.8rem', fontWeight: 600, color: '#a78bfa',
              }}>
                <Sparkles size={13} />
                Free AI Spend Audit
              </div>
              <div style={{
                fontSize: '0.75rem', color: '#64748B',
                background: 'rgba(30,37,53,0.6)',
                border: '1px solid #1E2535',
                borderRadius: 100, padding: '5px 14px',
              }}>
                No login required
              </div>
            </div>

            {/* Headline */}
            <h1 style={{
              fontSize: 'clamp(2.4rem, 5vw, 3.6rem)',
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: '-0.04em',
              marginBottom: 20,
              color: '#F1F5F9',
            }}>
              Stop Overpaying
              <br />
              <span style={{
                background: 'linear-gradient(135deg, #a78bfa 0%, #7c3aed 50%, #4f46e5 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                For AI Tools
              </span>
            </h1>

            {/* Subheadline */}
            <p style={{
              fontSize: '1.1rem', color: '#64748B', lineHeight: 1.65,
              marginBottom: 36, maxWidth: 460,
              fontWeight: 400,
            }}>
              Discover hidden savings across ChatGPT, Claude, Cursor, Copilot and Gemini in under 60 seconds.
              Free, instant, and brutally honest.
            </p>

            {/* CTAs */}
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 40 }}>
              <button
                onClick={() => router.push('/assessment')}
                style={{
                  background: 'linear-gradient(135deg, #7C3AED, #9333EA)',
                  color: 'white',
                  fontWeight: 700,
                  borderRadius: 10,
                  padding: '13px 28px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  display: 'flex', alignItems: 'center', gap: 8,
                  transition: 'all 0.2s ease',
                  boxShadow: '0 4px 20px rgba(124,58,237,0.35)',
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.boxShadow = '0 8px 32px rgba(124,58,237,0.5)'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(124,58,237,0.35)'
                  e.currentTarget.style.transform = 'none'
                }}
              >
                Run Free Audit
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => router.push('/share/demo')}
                style={{
                  background: 'transparent',
                  color: '#94A3B8',
                  fontWeight: 600,
                  borderRadius: 10,
                  padding: '13px 28px',
                  border: '1px solid #1E2535',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  display: 'flex', alignItems: 'center', gap: 8,
                  transition: 'all 0.2s ease',
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = '#7C3AED'
                  e.currentTarget.style.color = '#a78bfa'
                  e.currentTarget.style.background = 'rgba(124,58,237,0.05)'
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = '#1E2535'
                  e.currentTarget.style.color = '#94A3B8'
                  e.currentTarget.style.background = 'transparent'
                }}
              >
                View Sample Report
              </button>
            </div>

            {/* Trust badges */}
            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
              {[
                { icon: <Shield size={13} />, text: 'No API keys needed' },
                { icon: <TrendingDown size={13} />, text: 'Avg $280/mo saved' },
                { icon: <Sparkles size={13} />, text: 'Pricing verified weekly' },
              ].map((item) => (
                <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ color: '#10B981' }}>{item.icon}</span>
                  <span style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: 500 }}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Preview card */}
          <div style={{ position: 'relative' }}>
            <OptimizationCard />
          </div>
        </div>

        {/* Tool logos strip */}
        <div style={{ marginTop: 80, textAlign: 'center' }}>
          <p style={{ fontSize: '0.75rem', color: '#374151', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 20 }}>
            Pricing verified from official vendor sources
          </p>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
            {TOOL_LOGOS.map((tool) => (
              <div key={tool} style={{
                background: '#12151C',
                border: '1px solid #1E2535',
                borderRadius: 8,
                padding: '7px 16px',
                fontSize: '0.8rem',
                color: '#64748B',
                fontWeight: 500,
                transition: 'all 0.15s ease',
              }}>
                {tool}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  )
}

function OptimizationCard() {
  return (
    <div style={{
      background: '#12151C',
      border: '1px solid #1E2535',
      borderRadius: 16,
      padding: 28,
      position: 'relative',
      boxShadow: '0 32px 64px rgba(0,0,0,0.5)',
    }}>
      {/* Glow effect */}
      <div style={{
        position: 'absolute', top: -1, left: -1, right: -1, height: 3,
        background: 'linear-gradient(90deg, #7C3AED, #9333EA, #7C3AED)',
        borderRadius: '16px 16px 0 0',
      }} />

      <p style={{ fontSize: '0.78rem', color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 20 }}>
        Optimization Potential
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 24 }}>
        <SpendRow label="Current Spend" value="$320/month" color="#EF4444" />
        <SpendRow label="Optimized Spend" value="$180/month" color="#10B981" />
        <div style={{ height: 1, background: '#1E2535' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.9rem', color: '#94A3B8', fontWeight: 500 }}>Potential Savings</span>
          <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#10B981' }}>$140/month</span>
        </div>
      </div>

      <div style={{
        background: 'linear-gradient(135deg, rgba(16,185,129,0.12), rgba(16,185,129,0.05))',
        border: '1px solid rgba(16,185,129,0.2)',
        borderRadius: 10,
        padding: '14px 18px',
        textAlign: 'center',
      }}>
        <p style={{ fontSize: '0.75rem', color: '#64748B', marginBottom: 4 }}>Annual Savings</p>
        <p style={{
          fontSize: '2rem', fontWeight: 900, letterSpacing: '-0.04em',
          background: 'linear-gradient(135deg, #10B981, #34D399)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
        }}>
          $1,680/year
        </p>
      </div>

      {/* Mini breakdown */}
      <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {[
          { tool: 'ChatGPT Team → Plus', saving: '$40/mo', pct: 70 },
          { tool: 'Cursor Business → Pro', saving: '$20/mo', pct: 45 },
          { tool: 'Claude Team → Pro', saving: '$80/mo', pct: 90 },
        ].map((item) => (
          <div key={item.tool}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontSize: '0.75rem', color: '#64748B' }}>{item.tool}</span>
              <span style={{ fontSize: '0.75rem', color: '#10B981', fontWeight: 600 }}>{item.saving}</span>
            </div>
            <div style={{ height: 4, background: '#1E2535', borderRadius: 2 }}>
              <div style={{ height: '100%', width: `${item.pct}%`, background: 'linear-gradient(90deg, #7C3AED, #10B981)', borderRadius: 2, transition: 'width 1s ease' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function SpendRow({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{ fontSize: '0.9rem', color: '#94A3B8', fontWeight: 500 }}>{label}</span>
      <span style={{ fontSize: '1rem', fontWeight: 700, color }}>{value}</span>
    </div>
  )
}
