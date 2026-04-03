<script setup lang="ts">
import { ref } from 'vue'
import CaptureInput from './components/CaptureInput.vue'
import TaskList from './components/TaskList.vue'
import Dashboard from './components/Dashboard.vue'
import PomodoroTimer from './components/PomodoroTimer.vue'
import DataPanel from './components/DataPanel.vue'

type View = 'dump' | 'today' | 'timer' | 'data'
const currentView = ref<View>('dump')

const tabs: { id: View; label: string; icon: string }[] = [
  { id: 'dump', label: 'Dump', icon: '🧠' },
  { id: 'today', label: 'Today', icon: '📋' },
  { id: 'timer', label: 'Timer', icon: '⏱️' },
  { id: 'data', label: 'Data', icon: '⚙️' },
]
</script>

<template>
  <div class="min-h-screen px-4 py-8 md:py-12">
    <div class="mx-auto max-w-2xl">
      <header class="mb-6 text-center">
        <h1 class="text-4xl font-bold tracking-tight text-warm-700 dark:text-warm-400">
          braindump
        </h1>
        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
          dump it, mood it, do it
        </p>
      </header>

      <!-- Navigation tabs -->
      <nav class="mb-6 flex justify-center gap-1 rounded-xl bg-gray-100 p-1 dark:bg-gray-800">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          @click="currentView = tab.id"
          :class="[
            'flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-all',
            currentView === tab.id
              ? 'bg-white text-gray-800 shadow-sm dark:bg-gray-700 dark:text-gray-100'
              : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200',
          ]"
        >
          <span>{{ tab.icon }}</span>
          <span>{{ tab.label }}</span>
        </button>
      </nav>

      <main>
        <template v-if="currentView === 'dump'">
          <CaptureInput />
          <TaskList />
        </template>
        <Dashboard v-else-if="currentView === 'today'" />
        <PomodoroTimer v-else-if="currentView === 'timer'" />
        <DataPanel v-else-if="currentView === 'data'" />
      </main>
    </div>
  </div>
</template>
