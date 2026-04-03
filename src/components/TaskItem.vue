<script setup lang="ts">
import { useTasks } from '../store'
import { MOOD_EMOJIS } from '../types'
import type { Task } from '../types'

defineProps<{ task: Task }>()
const { toggleComplete, deleteTask } = useTasks()

function timeAgo(ts: number): string {
  const seconds = Math.floor((Date.now() - ts) / 1000)
  if (seconds < 60) return 'just now'
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}
</script>

<template>
  <div
    :class="[
      'group flex items-start gap-3 rounded-xl px-4 py-3 transition-all',
      task.completed
        ? 'bg-gray-100 opacity-60 dark:bg-gray-800/50'
        : 'bg-white shadow-sm dark:bg-gray-800',
    ]"
  >
    <button
      @click="toggleComplete(task.id)"
      :class="[
        'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
        task.completed
          ? 'border-sage-500 bg-sage-500 text-white dark:border-sage-400 dark:bg-sage-400'
          : 'border-gray-300 hover:border-sage-400 dark:border-gray-600 dark:hover:border-sage-400',
      ]"
      :title="task.completed ? 'Undo' : 'Complete'"
    >
      <svg v-if="task.completed" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    </button>

    <div class="min-w-0 flex-1">
      <p :class="['text-base', task.completed && 'line-through']">
        {{ task.text }}
      </p>
      <p class="mt-0.5 text-xs text-gray-400 dark:text-gray-500">
        {{ MOOD_EMOJIS[task.mood] }} · {{ timeAgo(task.createdAt) }}
      </p>
    </div>

    <button
      @click="deleteTask(task.id)"
      class="shrink-0 rounded-lg p-1.5 text-gray-300 opacity-0 transition-all hover:bg-red-50 hover:text-red-400 group-hover:opacity-100 dark:text-gray-600 dark:hover:bg-red-900/20 dark:hover:text-red-400"
      title="Delete"
    >
      <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>
  </div>
</template>
