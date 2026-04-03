import * as Y from 'yjs'
import { IndexeddbPersistence } from 'y-indexeddb'
import { ref, computed, type Ref } from 'vue'
import type { Task, Mood } from './types'

const doc = new Y.Doc()
const persistence = new IndexeddbPersistence('braindump-db', doc)
const yTasks = doc.getArray<Task>('tasks')

const tasks: Ref<Task[]> = ref([])

function syncTasks() {
  tasks.value = yTasks.toArray()
}

yTasks.observe(syncTasks)
persistence.once('synced', syncTasks)

function isToday(ts: number): boolean {
  const d = new Date(ts)
  const now = new Date()
  return d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
}

export function useTasks() {
  function addTask(text: string, mood: Mood) {
    const task: Task = {
      id: crypto.randomUUID(),
      text: text.trim(),
      mood,
      completed: false,
      createdAt: Date.now(),
    }
    yTasks.push([task])
  }

  function updateTask(id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>) {
    const index = yTasks.toArray().findIndex((t) => t.id === id)
    if (index === -1) return
    const task = yTasks.get(index)
    doc.transact(() => {
      yTasks.delete(index, 1)
      yTasks.insert(index, [{ ...task, ...updates }])
    })
  }

  function toggleComplete(id: string) {
    const index = yTasks.toArray().findIndex((t) => t.id === id)
    if (index === -1) return
    const task = yTasks.get(index)
    const nowCompleted = !task.completed
    doc.transact(() => {
      yTasks.delete(index, 1)
      yTasks.insert(index, [{
        ...task,
        completed: nowCompleted,
        completedAt: nowCompleted ? Date.now() : undefined,
      }])
    })
  }

  function deleteTask(id: string) {
    const index = yTasks.toArray().findIndex((t) => t.id === id)
    if (index === -1) return
    yTasks.delete(index, 1)
  }

  const completedToday = computed(() =>
    tasks.value.filter((t) => t.completed && t.completedAt && isToday(t.completedAt)).length
  )

  const totalTasks = computed(() => tasks.value.length)

  const currentStreak = computed(() => {
    let streak = 0
    const now = new Date()
    for (let i = 0; i < 365; i++) {
      const day = new Date(now)
      day.setDate(day.getDate() - i)
      const dayStart = new Date(day.getFullYear(), day.getMonth(), day.getDate()).getTime()
      const dayEnd = dayStart + 86400000
      const completed = tasks.value.some(
        (t) => t.completed && t.completedAt && t.completedAt >= dayStart && t.completedAt < dayEnd
      )
      if (completed) {
        streak++
      } else if (i > 0) {
        break
      }
    }
    return streak
  })

  function exportTasks(): string {
    return JSON.stringify({
      version: 1,
      exportedAt: new Date().toISOString(),
      tasks: tasks.value,
    }, null, 2)
  }

  function importTasks(json: string) {
    const data = JSON.parse(json)
    const incoming: Task[] = data.tasks ?? data
    if (!Array.isArray(incoming)) throw new Error('Invalid data format')
    doc.transact(() => {
      yTasks.delete(0, yTasks.length)
      yTasks.push(incoming)
    })
  }

  function clearAllTasks() {
    doc.transact(() => {
      yTasks.delete(0, yTasks.length)
    })
  }

  return {
    tasks,
    addTask,
    updateTask,
    toggleComplete,
    deleteTask,
    completedToday,
    totalTasks,
    currentStreak,
    exportTasks,
    importTasks,
    clearAllTasks,
  }
}
