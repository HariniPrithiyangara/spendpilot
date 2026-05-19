'use client'

export default function PricingTransparency() {
  const sources = [
    { tool: 'Cursor', plan: 'Pro', price: '$20/user/mo', date: '2025-05-21' },
    { tool: 'GitHub Copilot', plan: 'Business', price: '$19/user/mo', date: '2025-05-21' },
    { tool: 'Claude', plan: 'Team', price: '$30/user/mo', date: '2025-05-21' },
    { tool: 'ChatGPT', plan: 'Team', price: '$30/user/mo', date: '2025-05-21' },
    { tool: 'Gemini', plan: 'Advanced', price: '$19.99/user/mo', date: '2025-05-21' },
  ]

  return (
    <section id="pricing-transparency" style={{ padding: '80px 24px', background: '#0E1117' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <p style={{ fontSize: '0.75rem', color: '#7C3AED', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>
            Verified Pricing
          </p>
          <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.2rem)', fontWeight: 800, letterSpacing: '-0.03em', color: '#F1F5F9', marginBottom: 12 }}>
            Every number cites an official source
          </h2>
          <p style={{ fontSize: '0.9rem', color: '#64748B' }}>
            We verify pricing from vendor pages weekly. No estimates, no guesses.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
          {sources.map((s) => (
            <div key={s.tool} style={{
              background: '#12151C', border: '1px solid #1E2535', borderRadius: 10, padding: '14px 16px',
              transition: 'border-color 0.2s ease',
            }}
              onMouseOver={(e) => (e.currentTarget.style.borderColor = '#7C3AED40')}
              onMouseOut={(e) => (e.currentTarget.style.borderColor = '#1E2535')}
            >
              <p style={{ fontSize: '0.85rem', fontWeight: 700, color: '#F1F5F9', marginBottom: 4 }}>{s.tool}</p>
              <p style={{ fontSize: '0.75rem', color: '#64748B', marginBottom: 8 }}>{s.plan}</p>
              <p style={{ fontSize: '1rem', fontWeight: 800, color: '#a78bfa' }}>{s.price}</p>
              <p style={{ fontSize: '0.65rem', color: '#374151', marginTop: 6 }}>Verified {s.date}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
