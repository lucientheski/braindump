<script setup lang="ts">
import { ref, watch } from 'vue'
import { useTasks } from '../store'
import { ENERGY_EMOJIS, ENERGY_LABELS, EFFORT_LABELS } from '../types'
import type { Task, Energy, Effort } from '../types'

const props = defineProps<{ task: Task }>()
const emit = defineEmits<{ close: [] }>()

const { updateTask } = useTasks()

const notes = ref(props.task.notes ?? '')
const tagInput = ref('')
const tags = ref<string[]>([...(props.task.tags ?? [])])
const effort = ref<Effort | undefined>(props.task.effort)
const energy = ref<Energy | undefined>(props.task.energy)

const energyLevels: Energy[] = [1, 2, 3, 4, 5]
const effortOptions: Effort[] = ['low', 'medium', 'high']

watch([notes, tags, effort, energy], () => {
  updateTask(props.task.id, {
    notes: notes.value || undefined,
    tags: tags.value.length > 0 ? [...tags.value] : undefined,
    effort: effort.value,
    energy: energy.value,
  })
}, { deep: true })

function addTag() {
  const tag = tagInput.value.trim().toLowerCase().replace(/^#/, '')
  if (tag && !tags.value.includes(tag)) {
    tags.value.push(tag)
  }
  tagInput.value = ''
}

function removeTag(tag: string) {
  tags.value = tags.value.filter((t) => t !== tag)
}

function onTagKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter' || e.key === ',') {
    e.preventDefault()
    addTag()
  }
  if (e.key === 'Backspace' && !tagInput.value && tags.value.length > 0) {
    tags.value.pop()
  }
}
</script>

<template>
  <div class="mt-3 space-y-4 border-t border-gray-200 pt-4 dark:border-gray-700">
    <!-- Notes -->
    <div>
      <label class="mb-1 block text-xs font-medium text-gray-500 dark:text-gray-400">Notes</label>
      <textarea
        v-model="notes"
        placeholder="Add context, links, anything that helps future-you..."
        rows="2"
        class="w-full resize-none rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none transition-colors focus:border-warm-400 dark:border-gray-600 dark:bg-gray-700/50 dark:focus:border-warm-500"
      />
    </div>

    <!-- Tags -->
    <div>
      <label class="mb-1 block text-xs font-medium text-gray-500 dark:text-gray-400">Tags</label>
      <div class="flex flex-wrap items-center gap-1.5 rounded-lg border border-gray-200 bg-gray-50 px-2 py-1.5 dark:border-gray-600 dark:bg-gray-700/50">
        <span
          v-for="tag in tags"
          :key="tag"
          class="inline-flex items-center gap-1 rounded-full bg-warm-100 px-2 py-0.5 text-xs font-medium text-warm-700 dark:bg-warm-900/30 dark:text-warm-400"
        >
          #{{ tag }}
          <button @click="removeTag(tag)" class="hover:text-warm-900 dark:hover:text-warm-200">&times;</button>
        </span>
        <input
          v-model="tagInput"
          @keydown="onTagKeydown"
          @blur="addTag"
          placeholder="add tag..."
          class="min-w-[80px] flex-1 bg-transparent py-0.5 text-xs outline-none placeholder-gray-400"
        />
      </div>
    </div>

    <!-- Energy -->
    <div>
      <label class="mb-1 block text-xs font-medium text-gray-500 dark:text-gray-400">Energy needed</label>
      <div class="flex items-center gap-1">
        <button
          v-for="e in energyLevels"
          :key="e"
          @click="energy = energy === e ? undefined : e"
          :title="ENERGY_LABELS[e]"
          :class="[
            'rounded-lg px-2 py-1 text-sm transition-all',
            energy === e
              ? 'bg-sage-100 ring-2 ring-sage-400 dark:bg-sage-900/30 dark:ring-sage-500'
              : 'opacity-40 hover:opacity-70',
          ]"
        >
          {{ ENERGY_EMOJIS[e] }}
        </button>
      </div>
    </div>

    <!-- Effort -->
    <div>
      <label class="mb-1 block text-xs font-medium text-gray-500 dark:text-gray-400">Effort</label>
      <div class="flex gap-2">
        <button
          v-for="opt in effortOptions"
          :key="opt"
          @click="effort = effort === opt ? undefined : opt"
          :class="[
            'rounded-lg px-3 py-1.5 text-xs font-medium transition-all',
            effort === opt
              ? 'bg-warm-100 ring-2 ring-warm-400 text-warm-700 dark:bg-warm-900/30 dark:ring-warm-500 dark:text-warm-400'
              : 'bg-gray-100 text-gray-500 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-400 dark:hover:bg-gray-600',
          ]"
        >
          {{ EFFORT_LABELS[opt] }}
        </button>
      </div>
    </div>

    <button
      @click="emit('close')"
      class="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
    >
      ▲ collapse
    </button>
  </div>
</template>
