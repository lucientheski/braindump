export interface Task {
  id: string
  text: string
  mood: Mood
  completed: boolean
  createdAt: number
}

export type Mood = 1 | 2 | 3 | 4 | 5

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
