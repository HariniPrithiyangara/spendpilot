'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const FAQS = [
  {
    q: 'How does SpendPilot access my data?',
    a: 'We do not require any direct integrations or API keys initially. You simply input your current plan details and seat counts, and our proprietary engine calculates the optimal stack based on vendor pricing logic. Your data stays in your browser unless you choose to save a report.',
  },
  {
    q: 'Is the audit actually free?',
    a: 'Yes, 100% free. The audit runs entirely on our side — you see results instantly with no payment required. We capture your email only after showing you results, and only if you want to receive the full report.',
  },
  {
    q: 'Which AI tools do you support?',
    a: 'We currently support ChatGPT (Plus/Team/Enterprise/API), Claude (Pro/Max/Team/Enterprise/API), Cursor (Hobby/Pro/Business), GitHub Copilot (Individual/Business/Enterprise), Gemini (Pro/Ultra/API), OpenAI API direct, Anthropic API direct, and Windsurf (Free/Pro/Teams).',
  },
  {
    q: 'How current is your pricing data?',
    a: 'We verify pricing from official vendor pages weekly. Every number in our engine traces back to a cited vendor URL, documented in our public PRICING_DATA.md file. We note the verification date on each source.',
  },
  {
    q: 'What happens after the audit?',
    a: 'You receive an instant on-screen report with per-tool recommendations and savings estimates. You can optionally enter your email to receive a formatted PDF version. For high-savings scenarios (>$500/month), we\'ll surface Credex\'s discounted AI credits as an additional savings opportunity.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" style={{ padding: '100px 24px' }}>
      <div style={{ maxWidth: '760px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <p style={{ fontSize: '0.75rem', color: '#7C3AED', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>
            FAQ
          </p>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: 800, letterSpacing: '-0.03em', color: '#F1F5F9' }}>
            Frequently Asked Questions
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {FAQS.map((faq, i) => (
            <div
              key={i}
              style={{
                background: open === i ? '#12151C' : '#0E1117',
                border: `1px solid ${open === i ? '#7C3AED40' : '#1E2535'}`,
                borderRadius: 12,
                overflow: 'hidden',
                transition: 'all 0.2s ease',
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: '100%',
                  padding: '18px 22px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  gap: 16,
                }}
              >
                <span style={{
                  fontSize: '0.975rem',
                  fontWeight: 600,
                  color: open === i ? '#F1F5F9' : '#94A3B8',
                  letterSpacing: '-0.01em',
                  lineHeight: 1.4,
                }}>
                  {faq.q}
                </span>
                <div style={{
                  width: 26, height: 26, flexShrink: 0,
                  background: open === i ? 'rgba(124,58,237,0.2)' : '#1E2535',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.2s ease',
                }}>
                  <ChevronDown
                    size={14}
                    color={open === i ? '#a78bfa' : '#64748B'}
                    style={{ transition: 'transform 0.2s ease', transform: open === i ? 'rotate(180deg)' : 'none' }}
                  />
                </div>
              </button>

              {open === i && (
                <div style={{ padding: '0 22px 20px' }}>
                  <p style={{ fontSize: '0.9rem', color: '#64748B', lineHeight: 1.7 }}>
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
