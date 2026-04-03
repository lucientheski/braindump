<script setup lang="ts">
import { computed } from 'vue'
import { useTasks } from '../store'
import TaskItem from './TaskItem.vue'

const { tasks } = useTasks()

const activeTasks = computed(() =>
  [...tasks.value]
    .filter((t) => !t.completed)
    .sort((a, b) => b.mood - a.mood || b.createdAt - a.createdAt)
)

const completedTasks = computed(() =>
  [...tasks.value]
    .filter((t) => t.completed)
    .sort((a, b) => b.createdAt - a.createdAt)
)
</script>

<template>
  <div class="mt-6">
    <div v-if="activeTasks.length === 0 && completedTasks.length === 0" class="py-12 text-center">
      <p class="text-5xl">🧠</p>
      <p class="mt-3 text-gray-400 dark:text-gray-500">
        Your brain is empty. That's either zen or you haven't dumped yet.
      </p>
    </div>

    <div v-if="activeTasks.length > 0" class="space-y-2">
      <TaskItem v-for="task in activeTasks" :key="task.id" :task="task" />
    </div>

    <details v-if="completedTasks.length > 0" class="mt-6" open>
      <summary class="cursor-pointer text-sm font-medium text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300">
        Done ({{ completedTasks.length }})
      </summary>
      <div class="mt-2 space-y-2">
        <TaskItem v-for="task in completedTasks" :key="task.id" :task="task" />
      </div>
    </details>
  </div>
</template>
