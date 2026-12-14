import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { diagnose } from '@/engine/certaintyFactor'

export const useDiagnosisStore = defineStore('diagnosis', () => {
  /** @type {import('vue').Ref<string[]>} */
  const selectedSymptomCodes = ref([])

  /** @type {import('vue').Ref<import('@/engine/certaintyFactor').DiagnosisResult[]>} */
  const results = ref([])

  const hasSelection = computed(() => selectedSymptomCodes.value.length > 0)
  const topResult = computed(() => results.value[0] ?? null)

  function isSelected(code) {
    return selectedSymptomCodes.value.includes(code)
  }

  function toggleSymptom(code) {
    selectedSymptomCodes.value = isSelected(code)
      ? selectedSymptomCodes.value.filter((item) => item !== code)
      : [...selectedSymptomCodes.value, code].sort()
  }

  function runDiagnosis() {
    results.value = diagnose(selectedSymptomCodes.value)
    return results.value
  }

  /**
   * Populate selected symptoms (e.g. from a saved history entry) and recompute results.
   * @param {string[]} codes
   */
  function loadFromSymptoms(codes) {
    selectedSymptomCodes.value = [...codes].sort()
    return runDiagnosis()
  }

  function reset() {
    selectedSymptomCodes.value = []
    results.value = []
  }

  return {
    selectedSymptomCodes,
    results,
    hasSelection,
    topResult,
    isSelected,
    toggleSymptom,
    runDiagnosis,
    loadFromSymptoms,
    reset,
  }
})
