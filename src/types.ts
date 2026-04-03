export interface Task {
  id: string
  text: string
  mood: Mood
  completed: boolean
  createdAt: number
  completedAt?: number
  notes?: string
  tags?: string[]
  effort?: Effort
  energy?: Energy
}

export type Mood = 1 | 2 | 3 | 4 | 5
export type Energy = 1 | 2 | 3 | 4 | 5
export type Effort = 'low' | 'medium' | 'high'

export const MOOD_EMOJIS: Record<Mood, string> = {
  1: '😠',
  2: '😐',
  3: '😊',
  4: '😄',
  5: '🤩',
}

export const MOOD_LABELS: Record<Mood, string> = {
  1: 'rough',
  2: 'meh',
  3: 'okay',
  4: 'good',
  5: 'great',
}

export const ENERGY_EMOJIS: Record<Energy, string> = {
  1: '🪫',
  2: '🔋',
  3: '🔋🔋',
  4: '🔋🔋🔋',
  5: '⚡',
}

export const ENERGY_LABELS: Record<Energy, string> = {
  1: 'barely there',
  2: 'low',
  3: 'moderate',
  4: 'good',
  5: 'wired',
}

export const EFFORT_LABELS: Record<Effort, string> = {
  low: '🍃 Low',
  medium: '🏋️ Medium',
  high: '🏔️ High',
}
