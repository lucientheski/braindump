<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTasks } from '../store'
import { ENERGY_EMOJIS, ENERGY_LABELS } from '../types'
import type { Energy } from '../types'

const { tasks, completedToday, totalTasks, currentStreak, toggleComplete } = useTasks()

const userEnergy = ref<Energy>(3)
const energyLevels: Energy[] = [1, 2, 3, 4, 5]

const todayTasks = computed(() => {
  const active = tasks.value.filter((t) => !t.completed)
  return [...active].sort((a, b) => {
    // Tasks with energy matching user's current energy come first
    const aMatch = a.energy ? Math.abs(a.energy - userEnergy.value) : 3
    const bMatch = b.energy ? Math.abs(b.energy - userEnergy.value) : 3
    if (aMatch !== bMatch) return aMatch - bMatch
    // Then by effort (low first when low energy, high first when high energy)
    const effortOrder = { low: 1, medium: 2, high: 3 }
    const aEffort = a.effort ? effortOrder[a.effort] : 2
    const bEffort = b.effort ? effortOrder[b.effort] : 2
    if (userEnergy.value <= 2) return aEffort - bEffort
    return bEffort - aEffort
  })
})

const encouragement = computed(() => {
  const n = completedToday.value
  if (n === 0) return { emoji: '🌱', text: "Ready when you are. No rush." }
  if (n === 1) return { emoji: '🎯', text: "First one done! Momentum started." }
  if (n <= 3) return { emoji: '🔥', text: `${n} tasks done — you're rolling!` }
  if (n <= 6) return { emoji: '⭐', text: `${n} tasks! That's a great day.` }
  return { emoji: '🏆', text: `${n} tasks?! You're unstoppable!` }
})

const streakMessage = computed(() => {
  const s = currentStreak.value
  if (s === 0) return ''
  if (s === 1) return '1 day active'
  return `${s} day streak`
})
</script>

<template>
  <div class="space-y-6">
    <!-- Energy selector -->
    <div class="rounded-2xl bg-white p-5 shadow-sm dark:bg-gray-800">
      <p class="mb-3 text-sm font-medium text-gray-500 dark:text-gray-400">How's your energy right now?</p>
      <div class="flex items-center gap-2">
        <button
          v-for="e in energyLevels"
          :key="e"
          @click="userEnergy = e"
          :title="ENERGY_LABELS[e]"
          :class="[
            'rounded-xl px-3 py-2 text-lg transition-all',
            userEnergy === e
              ? 'scale-110 bg-sage-100 ring-2 ring-sage-400 dark:bg-sage-900/30 dark:ring-sage-500'
              : 'opacity-40 hover:opacity-70 hover:scale-105',
          ]"
        >
          {{ ENERGY_EMOJIS[e] }}
        </button>
        <span class="ml-2 text-sm text-gray-400 dark:text-gray-500">{{ ENERGY_LABELS[userEnergy] }}</span>
      </div>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-3 gap-3">
      <div class="rounded-xl bg-white p-4 text-center shadow-sm dark:bg-gray-800">
        <p class="text-2xl font-bold text-warm-500">{{ completedToday }}</p>
        <p class="text-xs text-gray-400 dark:text-gray-500">done today</p>
      </div>
      <div class="rounded-xl bg-white p-4 text-center shadow-sm dark:bg-gray-800">
        <p class="text-2xl font-bold text-sage-500">{{ totalTasks }}</p>
        <p class="text-xs text-gray-400 dark:text-gray-500">total tasks</p>
      </div>
      <div class="rounded-xl bg-white p-4 text-center shadow-sm dark:bg-gray-800">
        <p class="text-2xl font-bold text-warm-400">{{ currentStreak }}</p>
        <p class="text-xs text-gray-400 dark:text-gray-500">{{ streakMessage || 'day streak' }}</p>
      </div>
    </div>

    <!-- Encouragement -->
    <div class="rounded-xl bg-warm-50 px-4 py-3 text-center dark:bg-warm-900/20">
      <span class="text-2xl">{{ encouragement.emoji }}</span>
      <p class="mt-1 text-sm font-medium text-warm-700 dark:text-warm-400">{{ encouragement.text }}</p>
    </div>

    <!-- Today's tasks sorted by energy match -->
    <div>
      <h3 class="mb-3 text-sm font-medium text-gray-500 dark:text-gray-400">
        Best tasks for your energy
      </h3>
      <div v-if="todayTasks.length === 0" class="py-8 text-center">
        <p class="text-3xl">✨</p>
        <p class="mt-2 text-sm text-gray-400 dark:text-gray-500">
          All clear! Enjoy the moment.
        </p>
      </div>
      <div v-else class="space-y-2">
        <div
          v-for="task in todayTasks"
          :key="task.id"
          class="flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-sm dark:bg-gray-800"
        >
          <button
            @click="toggleComplete(task.id)"
            class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-gray-300 transition-colors hover:border-sage-400 dark:border-gray-600 dark:hover:border-sage-400"
            title="Complete"
          >
          </button>
          <div class="min-w-0 flex-1">
            <p class="text-sm">{{ task.text }}</p>
            <div class="mt-0.5 flex items-center gap-2 text-xs text-gray-400">
              <span v-if="task.energy">{{ ENERGY_EMOJIS[task.energy] }}</span>
              <span v-if="task.effort" class="rounded bg-gray-100 px-1.5 py-0.5 dark:bg-gray-700">{{ task.effort }}</span>
              <span v-if="task.tags?.length" v-for="tag in task.tags" :key="tag" class="text-warm-500">#{{ tag }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
