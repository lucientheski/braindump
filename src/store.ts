import * as Y from 'yjs'
import { IndexeddbPersistence } from 'y-indexeddb'
import { ref, type Ref } from 'vue'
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

  function toggleComplete(id: string) {
    const index = yTasks.toArray().findIndex((t) => t.id === id)
    if (index === -1) return
    const task = yTasks.get(index)
    doc.transact(() => {
      yTasks.delete(index, 1)
      yTasks.insert(index, [{ ...task, completed: !task.completed }])
    })
  }

  function deleteTask(id: string) {
    const index = yTasks.toArray().findIndex((t) => t.id === id)
    if (index === -1) return
    yTasks.delete(index, 1)
  }

  return {
    tasks,
    addTask,
    toggleComplete,
    deleteTask,
  }
}
