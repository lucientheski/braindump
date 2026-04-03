<script setup lang="ts">
import CaptureInput from './components/CaptureInput.vue'
import TaskList from './components/TaskList.vue'
</script>

<template>
  <div class="min-h-screen px-4 py-8 md:py-12">
    <div class="mx-auto max-w-2xl">
      <header class="mb-8 text-center">
        <h1 class="text-4xl font-bold tracking-tight text-warm-700 dark:text-warm-400">
          braindump
        </h1>
        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
          dump it, mood it, do it
        </p>
      </header>

      <main>
        <CaptureInput />
        <TaskList />
      </main>
    </div>
  </div>
</template>
