'use client'

interface ProgressBarProps {
  currentStep: number
  totalSteps: number
  labels: string[]
}

export default function ProgressBar({ currentStep, totalSteps, labels }: ProgressBarProps) {
  const progress = ((currentStep - 1) / (totalSteps - 1)) * 100

  return (
    <div style={{ width: '100%' }}>
      {/* Label */}
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <p style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: 600 }}>
          Step {currentStep} of {totalSteps}: {labels[currentStep - 1]}
        </p>
      </div>

      {/* Bar */}
      <div style={{
        height: 3,
        background: '#1E2535',
        borderRadius: 2,
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, height: '100%',
          width: `${progress}%`,
          background: 'linear-gradient(90deg, #7C3AED, #9333EA)',
          borderRadius: 2,
          transition: 'width 0.4s ease',
          boxShadow: '0 0 8px rgba(124,58,237,0.5)',
        }} />
      </div>

      {/* Step dots */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
        {labels.map((label, i) => {
          const step = i + 1
          const isDone = step < currentStep
          const isActive = step === currentStep
          return (
            <div key={step} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, flex: 1 }}>
              <div style={{
                width: 8, height: 8,
                borderRadius: '50%',
                background: isDone ? '#10B981' : isActive ? '#7C3AED' : '#1E2535',
                border: isActive ? '2px solid #7C3AED' : isDone ? '2px solid #10B981' : '2px solid #1E2535',
                transition: 'all 0.3s ease',
                boxShadow: isActive ? '0 0 8px rgba(124,58,237,0.5)' : 'none',
              }} />
            </div>
          )
        })}
      </div>
    </div>
  )
}
