<script setup lang="ts">
import { MOOD_EMOJIS, MOOD_LABELS, type Mood } from '../types'

const model = defineModel<Mood>({ required: true })

const moods: Mood[] = [1, 2, 3, 4, 5]
</script>

<template>
  <div class="flex items-center gap-1">
    <button
      v-for="m in moods"
      :key="m"
      @click="model = m"
      :title="MOOD_LABELS[m]"
      :class="[
        'rounded-lg px-2 py-1 text-2xl transition-all',
        model === m
          ? 'scale-110 bg-warm-100 ring-2 ring-warm-400 dark:bg-warm-900/30 dark:ring-warm-500'
          : 'opacity-50 hover:opacity-80 hover:scale-105',
      ]"
    >
      {{ MOOD_EMOJIS[m] }}
    </button>
  </div>
</template>
