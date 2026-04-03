<script setup lang="ts">
import { ref } from 'vue'
import { useTasks } from '../store'

const { tasks, exportTasks, importTasks, clearAllTasks } = useTasks()

const showClearConfirm = ref(false)
const importStatus = ref<{ type: 'success' | 'error'; message: string } | null>(null)

function handleExport() {
  const json = exportTasks()
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `braindump-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(url)
}

function handleImportClick() {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = '.json'
  input.onchange = async () => {
    const file = input.files?.[0]
    if (!file) return
    try {
      const text = await file.text()
      importTasks(text)
      importStatus.value = { type: 'success', message: `Imported successfully! ${tasks.value.length} tasks loaded.` }
    } catch {
      importStatus.value = { type: 'error', message: 'Invalid file. Please select a braindump JSON export.' }
    }
    setTimeout(() => (importStatus.value = null), 4000)
  }
  input.click()
}

function confirmClear() {
  clearAllTasks()
  showClearConfirm.value = false
}
</script>

<template>
  <div class="space-y-6">
    <h2 class="text-xl font-semibold text-gray-800 dark:text-gray-100">Data & Settings</h2>

    <!-- Stats -->
    <div class="rounded-xl bg-gray-50 p-4 dark:bg-gray-800/50">
      <p class="text-sm text-gray-500 dark:text-gray-400">
        You have <span class="font-semibold text-gray-800 dark:text-gray-100">{{ tasks.length }}</span> tasks stored locally.
      </p>
    </div>

    <!-- Export -->
    <section>
      <h3 class="mb-2 text-sm font-medium text-gray-600 dark:text-gray-300">Export</h3>
      <p class="mb-3 text-xs text-gray-400">Download all your tasks as a JSON file. Keep a backup — your data, your control.</p>
      <button
        @click="handleExport"
        :disabled="tasks.length === 0"
        class="inline-flex items-center gap-2 rounded-lg bg-warm-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-warm-600 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <span>📥</span> Export JSON
      </button>
    </section>

    <!-- Import -->
    <section>
      <h3 class="mb-2 text-sm font-medium text-gray-600 dark:text-gray-300">Import</h3>
      <p class="mb-3 text-xs text-gray-400">Load tasks from a braindump JSON file. This replaces all current tasks.</p>
      <button
        @click="handleImportClick"
        class="inline-flex items-center gap-2 rounded-lg bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
      >
        <span>📤</span> Import JSON
      </button>
      <p
        v-if="importStatus"
        :class="[
          'mt-2 text-sm',
          importStatus.type === 'success' ? 'text-green-600 dark:text-green-400' : 'text-red-500 dark:text-red-400',
        ]"
      >
        {{ importStatus.message }}
      </p>
    </section>

    <!-- Clear -->
    <section>
      <h3 class="mb-2 text-sm font-medium text-red-500">Danger Zone</h3>
      <p class="mb-3 text-xs text-gray-400">Permanently delete all tasks. This cannot be undone.</p>

      <button
        v-if="!showClearConfirm"
        @click="showClearConfirm = true"
        :disabled="tasks.length === 0"
        class="inline-flex items-center gap-2 rounded-lg border border-red-300 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-40 disabled:cursor-not-allowed dark:border-red-700 dark:text-red-400 dark:hover:bg-red-900/20"
      >
        <span>🗑️</span> Clear All Data
      </button>

      <div v-else class="flex items-center gap-3 rounded-lg bg-red-50 p-3 dark:bg-red-900/20">
        <p class="text-sm text-red-700 dark:text-red-300">
          Delete all {{ tasks.length }} tasks? This is permanent.
        </p>
        <button
          @click="confirmClear"
          class="rounded-lg bg-red-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-red-700"
        >
          Yes, delete
        </button>
        <button
          @click="showClearConfirm = false"
          class="rounded-lg bg-gray-200 px-3 py-1.5 text-sm font-medium text-gray-600 transition hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300"
        >
          Cancel
        </button>
      </div>
    </section>
  </div>
</template>
