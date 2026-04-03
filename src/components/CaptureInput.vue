<script setup lang="ts">
import { ref } from 'vue'
import { useTasks } from '../store'
import MoodPicker from './MoodPicker.vue'
import type { Mood } from '../types'

const { addTask } = useTasks()

const text = ref('')
const mood = ref<Mood>(3)
const justSaved = ref(false)

function save() {
  if (!text.value.trim()) return
  addTask(text.value, mood.value)
  text.value = ''
  mood.value = 3
  justSaved.value = true
  setTimeout(() => (justSaved.value = false), 600)
}

function onKeydown(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
    save()
  }
}
</script>

<template>
  <div class="rounded-2xl bg-white p-5 shadow-sm dark:bg-gray-800">
    <textarea
      v-model="text"
      @keydown="onKeydown"
      placeholder="What's on your mind? Just dump it here..."
      rows="3"
      class="w-full resize-none rounded-xl border-2 border-warm-200 bg-warm-50/50 px-4 py-3 text-lg placeholder-gray-400 outline-none transition-colors focus:border-warm-400 dark:border-gray-600 dark:bg-gray-700/50 dark:placeholder-gray-500 dark:focus:border-warm-500"
      autofocus
    />

    <div class="mt-3 flex items-center justify-between gap-3">
      <MoodPicker v-model="mood" />

      <button
        @click="save"
        :disabled="!text.trim()"
        class="relative rounded-xl bg-warm-500 px-6 py-2.5 font-semibold text-white shadow-sm transition-all hover:bg-warm-600 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-warm-600 dark:hover:bg-warm-500"
      >
        <span :class="justSaved ? 'opacity-0' : 'opacity-100'" class="transition-opacity">
          Save
        </span>
        <span
          v-if="justSaved"
          class="absolute inset-0 flex items-center justify-center text-lg"
        >
          ✓
        </span>
      </button>
    </div>

    <p class="mt-2 text-right text-xs text-gray-400 dark:text-gray-500">
      <kbd class="rounded border border-gray-300 px-1 py-0.5 text-[10px] dark:border-gray-600">⌘</kbd>
      +
      <kbd class="rounded border border-gray-300 px-1 py-0.5 text-[10px] dark:border-gray-600">Enter</kbd>
      to save
    </p>
  </div>
</template>
