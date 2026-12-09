import { ref, watch } from 'vue'
import { defineStore } from 'pinia'

const STORAGE_KEY = 'sistem-pakar:history'

/**
 * @typedef {Object} HistoryEntry
 * @property {string} id
 * @property {string} createdAt - ISO date string.
 * @property {string[]} selectedSymptomCodes
 * @property {{ damageCode: string, cf: number, percentage: number }[]} results
 */

function loadEntries() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export const useHistoryStore = defineStore('history', () => {
  /** @type {import('vue').Ref<HistoryEntry[]>} */
  const entries = ref(loadEntries())

  watch(entries, (value) => localStorage.setItem(STORAGE_KEY, JSON.stringify(value)), {
    deep: true,
  })

  /**
   * @param {string[]} selectedSymptomCodes
   * @param {import('@/engine/certaintyFactor').DiagnosisResult[]} results
   */
  function addEntry(selectedSymptomCodes, results) {
    const entry = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      selectedSymptomCodes: [...selectedSymptomCodes],
      results: results.map((r) => ({
        damageCode: r.damage.code,
        cf: r.cf,
        percentage: r.percentage,
      })),
    }
    entries.value = [entry, ...entries.value]
    return entry
  }

  function removeEntry(id) {
    entries.value = entries.value.filter((entry) => entry.id !== id)
  }

  function clear() {
    entries.value = []
  }

  return { entries, addEntry, removeEntry, clear }
})
