import ShareClient from './ShareClient'
import type { Metadata } from 'next'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const isDemo = id === 'demo'

  return {
    title: 'AI Spend Audit Results — SpendPilot',
    description: isDemo
      ? 'Example AI spend audit: $171/month in savings found. Run your own free audit in 60 seconds.'
      : 'Check out this AI spend audit — see where the savings were found.',
    openGraph: {
      title: '🔍 AI Spend Audit — SpendPilot',
      description: isDemo
        ? 'Demo: $171/mo ($2,052/yr) in potential savings found. Run your own free audit.'
        : 'See this AI spend optimization report.',
      type: 'website',
      siteName: 'SpendPilot',
    },
    twitter: {
      card: 'summary_large_image',
      title: '🔍 AI Spend Audit — SpendPilot',
      description: isDemo
        ? '$171/mo in AI savings found. Get your free audit.'
        : 'Check out this AI spend audit.',
    },
  }
}

export default async function SharePage({ params }: Props) {
  const { id } = await params
  return <ShareClient auditId={id} />
}
