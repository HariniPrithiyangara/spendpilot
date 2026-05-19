import { ToolDefinition, ToolId, UseCase } from '@/types'

export const TOOL_DEFINITIONS: Record<ToolId, ToolDefinition> = {
  chatgpt: {
    id: 'chatgpt',
    name: 'ChatGPT',
    shortName: 'CG',
    category: 'assistant',
    icon: 'CG',
    color: '#10A37F',
    bgColor: 'rgba(16, 163, 127, 0.12)',
    useCases: ['coding', 'writing', 'data', 'research', 'mixed'],
    plans: [
      { id: 'free', name: 'Free', pricePerSeat: 0, features: ['GPT-3.5', 'Limited GPT-4o'] },
      { id: 'plus', name: 'Plus', pricePerSeat: 20, features: ['GPT-4o', 'DALL-E 3', 'Advanced analytics'] },
      { id: 'team', name: 'Team', pricePerSeat: 30, minSeats: 2, features: ['Everything in Plus', 'Higher limits', 'Admin console'] },
      { id: 'enterprise', name: 'Enterprise', pricePerSeat: 60, minSeats: 10, features: ['Unlimited GPT-4o', 'SSO', 'Custom data'] },
      { id: 'api', name: 'API Direct', pricePerSeat: 0, features: ['Pay per token', 'gpt-4o / gpt-4o-mini'] },
    ],
  },
  claude: {
    id: 'claude',
    name: 'Claude',
    shortName: 'CL',
    category: 'assistant',
    icon: 'CL',
    color: '#D97706',
    bgColor: 'rgba(217, 119, 6, 0.12)',
    useCases: ['coding', 'writing', 'research', 'mixed'],
    plans: [
      { id: 'free', name: 'Free', pricePerSeat: 0, features: ['Claude 3 Haiku', 'Limited messages'] },
      { id: 'pro', name: 'Pro', pricePerSeat: 20, features: ['Claude 3.5 Sonnet', '5x usage', 'Priority access'] },
      { id: 'max', name: 'Max', pricePerSeat: 100, features: ['Claude 3.5 Sonnet', '20x usage', 'Projects'] },
      { id: 'team', name: 'Team', pricePerSeat: 30, minSeats: 2, features: ['Everything in Pro', 'Collaboration', 'Admin'] },
      { id: 'enterprise', name: 'Enterprise', pricePerSeat: 0, features: ['Custom pricing', 'SSO', 'Compliance'] },
      { id: 'api', name: 'API Direct', pricePerSeat: 0, features: ['Pay per token', 'claude-3-5-sonnet'] },
    ],
  },
  cursor: {
    id: 'cursor',
    name: 'Cursor',
    shortName: 'CR',
    category: 'coding',
    icon: 'CR',
    color: '#7C3AED',
    bgColor: 'rgba(124, 58, 237, 0.12)',
    useCases: ['coding'],
    plans: [
      { id: 'hobby', name: 'Hobby', pricePerSeat: 0, features: ['2000 completions/mo', 'Limited premium requests'] },
      { id: 'pro', name: 'Pro', pricePerSeat: 20, features: ['Unlimited completions', '500 fast premium requests'] },
      { id: 'business', name: 'Business', pricePerSeat: 40, minSeats: 1, features: ['Everything in Pro', 'SSO', 'Admin'] },
      { id: 'enterprise', name: 'Enterprise', pricePerSeat: 0, features: ['Custom pricing', 'SAML SSO', 'Compliance'] },
    ],
  },
  copilot: {
    id: 'copilot',
    name: 'GitHub Copilot',
    shortName: 'CP',
    category: 'coding',
    icon: 'CP',
    color: '#6366F1',
    bgColor: 'rgba(99, 102, 241, 0.12)',
    useCases: ['coding'],
    plans: [
      { id: 'individual', name: 'Individual', pricePerSeat: 10, features: ['Code completion', 'Chat', 'CLI'] },
      { id: 'business', name: 'Business', pricePerSeat: 19, features: ['Everything Individual', 'Org policies', 'Audit logs'] },
      { id: 'enterprise', name: 'Enterprise', pricePerSeat: 39, features: ['Everything Business', 'Custom models', 'GitHub.com access'] },
    ],
  },
  gemini: {
    id: 'gemini',
    name: 'Gemini',
    shortName: 'GM',
    category: 'assistant',
    icon: 'GM',
    color: '#4285F4',
    bgColor: 'rgba(66, 133, 244, 0.12)',
    useCases: ['coding', 'writing', 'data', 'research', 'mixed'],
    plans: [
      { id: 'free', name: 'Free', pricePerSeat: 0, features: ['Gemini 1.5 Flash', 'Limited usage'] },
      { id: 'pro', name: 'Gemini Advanced', pricePerSeat: 19.99, features: ['Gemini 1.5 Pro', '1TB storage', 'Priority access'] },
      { id: 'business', name: 'Workspace Business', pricePerSeat: 30, features: ['Gemini in all Workspace apps', 'Enterprise security'] },
      { id: 'api', name: 'API Direct', pricePerSeat: 0, features: ['Pay per token', 'gemini-1.5-pro / flash'] },
    ],
  },
  openai_api: {
    id: 'openai_api',
    name: 'OpenAI API',
    shortName: 'OA',
    category: 'api',
    icon: 'OA',
    color: '#10A37F',
    bgColor: 'rgba(16, 163, 127, 0.12)',
    useCases: ['coding', 'writing', 'data', 'research', 'mixed'],
    plans: [
      { id: 'payg', name: 'Pay-as-you-go', pricePerSeat: 0, features: ['gpt-4o: $2.50/1M tokens input', 'gpt-4o-mini: $0.15/1M tokens input'] },
      { id: 'tier1', name: 'Tier 1 (≥$100 spend)', pricePerSeat: 0, features: ['Higher rate limits', 'Same token pricing'] },
      { id: 'tier2', name: 'Tier 2 (≥$500 spend)', pricePerSeat: 0, features: ['Even higher rate limits', 'Dedicated support'] },
    ],
  },
  anthropic_api: {
    id: 'anthropic_api',
    name: 'Anthropic API',
    shortName: 'AN',
    category: 'api',
    icon: 'AN',
    color: '#D97706',
    bgColor: 'rgba(217, 119, 6, 0.12)',
    useCases: ['coding', 'writing', 'data', 'research', 'mixed'],
    plans: [
      { id: 'payg', name: 'Pay-as-you-go', pricePerSeat: 0, features: ['claude-3-5-sonnet: $3/1M input', 'claude-3-haiku: $0.25/1M input'] },
      { id: 'tier1', name: 'Tier 1 (≥$100 spend)', pricePerSeat: 0, features: ['Higher rate limits', 'Same token pricing'] },
      { id: 'tier2', name: 'Tier 2 (≥$500 spend)', pricePerSeat: 0, features: ['Even higher rate limits'] },
    ],
  },
  windsurf: {
    id: 'windsurf',
    name: 'Windsurf',
    shortName: 'WS',
    category: 'coding',
    icon: 'WS',
    color: '#06B6D4',
    bgColor: 'rgba(6, 182, 212, 0.12)',
    useCases: ['coding'],
    plans: [
      { id: 'free', name: 'Free', pricePerSeat: 0, features: ['Limited Flows', 'Basic autocomplete'] },
      { id: 'pro', name: 'Pro', pricePerSeat: 15, features: ['Unlimited Flows', 'Claude 3.5 Sonnet', 'GPT-4o access'] },
      { id: 'teams', name: 'Teams', pricePerSeat: 30, minSeats: 2, features: ['Everything Pro', 'Admin console', 'SSO'] },
    ],
  },
}

export const ALL_TOOLS: ToolId[] = [
  'chatgpt', 'claude', 'cursor', 'copilot', 'gemini', 'openai_api', 'anthropic_api', 'windsurf'
]

export const USE_CASE_LABELS: Record<UseCase, string> = {
  coding: '💻 Software Development',
  writing: '✍️ Content & Writing',
  data: '📊 Data Analysis',
  research: '🔬 Research',
  mixed: '🔀 Mixed / General',
}

export const TOOL_COLORS: Record<ToolId, string> = {
  chatgpt: '#10A37F',
  claude: '#D97706',
  cursor: '#7C3AED',
  copilot: '#6366F1',
  gemini: '#4285F4',
  openai_api: '#059669',
  anthropic_api: '#B45309',
  windsurf: '#06B6D4',
}
