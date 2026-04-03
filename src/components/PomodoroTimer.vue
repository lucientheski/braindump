<script setup lang="ts">
import { ref, computed, watch, onUnmounted } from 'vue'
import { useTasks } from '../store'

const { tasks, toggleComplete } = useTasks()

const WORK_DURATION = 25 * 60
const BREAK_DURATION = 5 * 60

type TimerState = 'idle' | 'work' | 'break'

const state = ref<TimerState>('idle')
const secondsLeft = ref(WORK_DURATION)
const intervalId = ref<ReturnType<typeof setInterval> | null>(null)
const selectedTaskId = ref<string | null>(null)
const originalTitle = document.title

const activeTasks = computed(() => tasks.value.filter((t) => !t.completed))
const selectedTask = computed(() =>
  selectedTaskId.value ? tasks.value.find((t) => t.id === selectedTaskId.value) : null
)

const totalSeconds = computed(() => state.value === 'break' ? BREAK_DURATION : WORK_DURATION)
const progress = computed(() => 1 - secondsLeft.value / totalSeconds.value)
const circumference = 2 * Math.PI * 54

const displayTime = computed(() => {
  const m = Math.floor(secondsLeft.value / 60)
  const s = secondsLeft.value % 60
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
})

const stateLabel = computed(() => {
  if (state.value === 'idle') return 'Ready'
  if (state.value === 'work') return 'Focus time'
  return 'Break time'
})

const stateColor = computed(() => {
  if (state.value === 'work') return 'text-warm-500'
  if (state.value === 'break') return 'text-sage-500'
  return 'text-gray-400'
})

// Update tab title
watch([displayTime, state], ([time, s]) => {
  if (s === 'idle') {
    document.title = originalTitle
  } else {
    const label = s === 'work' ? '🔥' : '☕'
    document.title = `${label} ${time} — braindump`
  }
})

function playNotification() {
  const ctx = new AudioContext()
  const now = ctx.currentTime

  // Pleasant chime — two ascending tones
  for (let i = 0; i < 3; i++) {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.type = 'sine'
    osc.frequency.value = 523.25 * (1 + i * 0.25) // C5 ascending
    gain.gain.setValueAtTime(0, now + i * 0.3)
    gain.gain.linearRampToValueAtTime(0.15, now + i * 0.3 + 0.05)
    gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.3 + 0.5)

    osc.start(now + i * 0.3)
    osc.stop(now + i * 0.3 + 0.5)
  }
}

function tick() {
  if (secondsLeft.value <= 0) {
    playNotification()
    if (state.value === 'work') {
      state.value = 'break'
      secondsLeft.value = BREAK_DURATION
    } else {
      stop()
    }
    return
  }
  secondsLeft.value--
}

function start() {
  if (state.value === 'idle') {
    state.value = 'work'
    secondsLeft.value = WORK_DURATION
  }
  if (intervalId.value) clearInterval(intervalId.value)
  intervalId.value = setInterval(tick, 1000)
}

function pause() {
  if (intervalId.value) {
    clearInterval(intervalId.value)
    intervalId.value = null
  }
}

function stop() {
  pause()
  state.value = 'idle'
  secondsLeft.value = WORK_DURATION
  document.title = originalTitle
}

function completeAndStop() {
  if (selectedTaskId.value) {
    toggleComplete(selectedTaskId.value)
    selectedTaskId.value = null
  }
  stop()
}

const isRunning = computed(() => intervalId.value !== null)

onUnmounted(() => {
  pause()
  document.title = originalTitle
})
</script>

<template>
  <div class="space-y-6">
    <!-- Timer ring -->
    <div class="flex flex-col items-center">
      <div class="relative h-48 w-48">
        <svg class="h-full w-full -rotate-90" viewBox="0 0 120 120">
          <!-- Background ring -->
          <circle
            cx="60" cy="60" r="54"
            fill="none"
            stroke="currentColor"
            stroke-width="6"
            class="text-gray-200 dark:text-gray-700"
          />
          <!-- Progress ring -->
          <circle
            cx="60" cy="60" r="54"
            fill="none"
            stroke="currentColor"
            stroke-width="6"
            stroke-linecap="round"
            :stroke-dasharray="circumference"
            :stroke-dashoffset="circumference * (1 - progress)"
            :class="stateColor"
            class="transition-all duration-1000"
          />
        </svg>
        <div class="absolute inset-0 flex flex-col items-center justify-center">
          <span class="text-3xl font-bold tabular-nums text-gray-800 dark:text-gray-100">
            {{ displayTime }}
          </span>
          <span class="mt-1 text-xs font-medium" :class="stateColor">{{ stateLabel }}</span>
        </div>
      </div>
    </div>

    <!-- Controls -->
    <div class="flex items-center justify-center gap-3">
      <button
        v-if="state === 'idle'"
        @click="start"
        class="rounded-xl bg-warm-500 px-8 py-3 font-semibold text-white shadow-sm transition-all hover:bg-warm-600 active:scale-95 dark:bg-warm-600 dark:hover:bg-warm-500"
      >
        Start Focus
      </button>
      <template v-else>
        <button
          v-if="isRunning"
          @click="pause"
          class="rounded-xl bg-gray-200 px-6 py-3 font-semibold text-gray-700 transition-all hover:bg-gray-300 active:scale-95 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
        >
          Pause
        </button>
        <button
          v-else
          @click="start"
          class="rounded-xl bg-sage-500 px-6 py-3 font-semibold text-white transition-all hover:bg-sage-600 active:scale-95 dark:bg-sage-600 dark:hover:bg-sage-500"
        >
          Resume
        </button>
        <button
          @click="stop"
          class="rounded-xl bg-gray-200 px-6 py-3 font-semibold text-gray-700 transition-all hover:bg-gray-300 active:scale-95 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
        >
          Stop
        </button>
        <button
          v-if="selectedTaskId"
          @click="completeAndStop"
          class="rounded-xl bg-sage-500 px-6 py-3 font-semibold text-white transition-all hover:bg-sage-600 active:scale-95 dark:bg-sage-600 dark:hover:bg-sage-500"
          title="Mark task done & stop"
        >
          Done ✓
        </button>
      </template>
    </div>

    <!-- Task selector -->
    <div class="rounded-2xl bg-white p-5 shadow-sm dark:bg-gray-800">
      <label class="mb-2 block text-sm font-medium text-gray-500 dark:text-gray-400">
        Focus on a task
      </label>
      <select
        v-model="selectedTaskId"
        class="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none transition-colors focus:border-warm-400 dark:border-gray-600 dark:bg-gray-700 dark:focus:border-warm-500"
      >
        <option :value="null">No specific task</option>
        <option v-for="task in activeTasks" :key="task.id" :value="task.id">
          {{ task.text }}
        </option>
      </select>
      <p v-if="selectedTask" class="mt-2 text-xs text-gray-400 dark:text-gray-500">
        Working on: {{ selectedTask.text }}
      </p>
    </div>
  </div>
</template>
