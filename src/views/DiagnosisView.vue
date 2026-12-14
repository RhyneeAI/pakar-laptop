<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import PageHeader from '@/components/common/PageHeader.vue'
import { symptoms } from '@/data/knowledgeBase'
import { useDiagnosisStore } from '@/stores/diagnosis'
import { useHistoryStore } from '@/stores/history'

const router = useRouter()
const diagnosisStore = useDiagnosisStore()
const historyStore = useHistoryStore()

const searchQuery = ref('')
const validationError = ref('')

const symptomByCode = new Map(symptoms.map((s) => [s.code, s]))

const symptomGroups = [
  {
    id: 'power',
    title: 'Daya, Baterai & Adaptor',
    badgeBg: 'bg-[#FDD5BD]',
    codes: ['G01', 'G11', 'G12', 'G13', 'G14', 'G16'],
  },
  {
    id: 'display',
    title: 'Layar & Tampilan',
    badgeBg: 'bg-[#BC84EE]',
    codes: ['G02', 'G17', 'G18', 'G19'],
  },
  {
    id: 'hardware',
    title: 'Suhu, Kipas & Sinyal Fisik',
    badgeBg: 'bg-[#FF823A]',
    codes: ['G03', 'G06', 'G07', 'G15', 'G20', 'G21', 'G22'],
  },
  {
    id: 'system',
    title: 'Performa, Booting & Sistem',
    badgeBg: 'bg-[#DCFD8B]',
    codes: ['G04', 'G05', 'G08', 'G09', 'G10', 'G23', 'G24'],
  },
]

const filteredGroups = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  return symptomGroups
    .map((group) => {
      const items = group.codes
        .map((code) => symptomByCode.get(code))
        .filter((symptom) => {
          if (!symptom) return false
          if (!query) return true
          return (
            symptom.code.toLowerCase().includes(query) ||
            symptom.description.toLowerCase().includes(query)
          )
        })
      return { ...group, items }
    })
    .filter((group) => group.items.length > 0)
})

const selectedSymptoms = computed(() =>
  diagnosisStore.selectedSymptomCodes.map((code) => symptomByCode.get(code)).filter(Boolean),
)

function handleToggle(code) {
  diagnosisStore.toggleSymptom(code)
  if (diagnosisStore.hasSelection) {
    validationError.value = ''
  }
}

function handleSubmit() {
  if (!diagnosisStore.hasSelection) {
    validationError.value = 'Pilih minimal 1 gejala sebelum memproses diagnosis.'
    return
  }
  validationError.value = ''
  const results = diagnosisStore.runDiagnosis()
  historyStore.addEntry(diagnosisStore.selectedSymptomCodes, results)
  router.push({ name: 'result' })
}

function handleReset() {
  diagnosisStore.reset()
  validationError.value = ''
}
</script>

<template>
  <div class="bg-dot-grid min-h-full">
    <section class="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-12">
      <PageHeader
        title="Diagnosis Kerusakan"
        subtitle="Centang satu atau lebih gejala yang dialami laptop Anda, lalu tekan Proses Diagnosis."
        accent-class="bg-[#BC84EE]"
      />

      <div class="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <!-- Symptom Checklist Column -->
        <div class="space-y-6 lg:col-span-8">
          <!-- Search filter -->
          <div
            class="rounded-2xl border-4 border-black bg-white p-4 shadow-[6px_6px_0px_#000000] sm:p-5"
          >
            <label for="symptom-search" class="block text-sm font-extrabold text-black">
              Cari Gejala (kode atau kata kunci)
            </label>
            <div class="mt-2 flex flex-col gap-3 sm:flex-row">
              <input
                id="symptom-search"
                v-model="searchQuery"
                type="search"
                placeholder="Contoh: BSOD, baterai, panas, G04..."
                class="min-h-[44px] w-full rounded-xl border-3 border-black bg-[#F8FAFC] px-4 py-2 text-sm font-semibold text-black placeholder:text-slate-500"
              />
              <button
                v-if="searchQuery"
                type="button"
                class="min-h-[44px] shrink-0 rounded-xl border-3 border-black bg-[#FDD5BD] px-4 py-2 text-sm font-black text-black shadow-[3px_3px_0px_#000000] transition-transform duration-150 hover:-translate-y-0.5"
                @click="searchQuery = ''"
              >
                Hapus Filter
              </button>
            </div>
          </div>

          <!-- Empty filter state -->
          <div
            v-if="filteredGroups.length === 0"
            class="rounded-2xl border-4 border-black bg-white p-8 text-center shadow-[6px_6px_0px_#000000]"
          >
            <p class="font-display text-lg font-extrabold text-black">
              Tidak ada gejala yang cocok dengan "{{ searchQuery }}"
            </p>
            <p class="mt-1 text-sm font-medium text-slate-600">
              Coba kata kunci lain atau hapus filter untuk melihat seluruh
              {{ symptoms.length }} gejala.
            </p>
            <button
              type="button"
              class="mt-4 inline-flex min-h-[44px] items-center rounded-xl border-3 border-black bg-[#DCFD8B] px-5 py-2 text-sm font-black text-black shadow-[4px_4px_0px_#000000]"
              @click="searchQuery = ''"
            >
              Tampilkan Semua Gejala
            </button>
          </div>

          <!-- Symptom groups -->
          <div v-else class="space-y-6">
            <fieldset
              v-for="group in filteredGroups"
              :key="group.id"
              class="rounded-2xl border-4 border-black bg-white p-5 shadow-[6px_6px_0px_#000000] sm:p-6"
            >
              <legend class="px-1">
                <span
                  :class="group.badgeBg"
                  class="inline-block rounded-xl border-3 border-black px-3.5 py-1 font-display text-sm font-black text-black shadow-[3px_3px_0px_#000000]"
                >
                  {{ group.title }}
                </span>
              </legend>

              <div class="mt-4 space-y-3">
                <label
                  v-for="symptom in group.items"
                  :key="symptom.code"
                  :for="`symptom-${symptom.code}`"
                  :class="
                    diagnosisStore.isSelected(symptom.code)
                      ? 'bg-[#DCFD8B] shadow-[4px_4px_0px_#000000]'
                      : 'bg-[#F8FAFC] hover:bg-[#FDD5BD]/50'
                  "
                  class="flex min-h-[52px] items-start gap-3.5 rounded-xl border-3 border-black p-3.5 transition-all duration-150 sm:items-center"
                >
                  <input
                    :id="`symptom-${symptom.code}`"
                    type="checkbox"
                    :checked="diagnosisStore.isSelected(symptom.code)"
                    class="mt-0.5 h-5 w-5 shrink-0 rounded border-2 border-black accent-black sm:mt-0"
                    @change="handleToggle(symptom.code)"
                  />
                  <div class="flex flex-1 flex-wrap items-baseline justify-between gap-2">
                    <span class="text-sm leading-snug font-bold text-black sm:text-base">
                      <span
                        class="mr-2 inline-block rounded-md border-2 border-black bg-white px-2 py-0.5 font-mono text-xs font-black text-black"
                      >
                        {{ symptom.code }}
                      </span>
                      {{ symptom.description }}
                    </span>
                    <span
                      v-if="diagnosisStore.isSelected(symptom.code)"
                      class="rounded-full border-2 border-black bg-white px-2.5 py-0.5 text-xs font-black text-black"
                    >
                      Dipilih
                    </span>
                  </div>
                </label>
              </div>
            </fieldset>
          </div>
        </div>

        <!-- Summary & Submit Panel -->
        <aside class="lg:sticky lg:top-24 lg:col-span-4">
          <div
            class="rounded-2xl border-4 border-black bg-white p-5 shadow-[8px_8px_0px_#000000] sm:p-6"
          >
            <div class="flex items-center justify-between gap-2 border-b-4 border-black pb-4">
              <h2 class="font-display text-xl font-black text-black">Ringkasan Gejala</h2>
              <span
                class="rounded-full border-2 border-black bg-[#DCFD8B] px-3 py-0.5 font-mono text-xs font-black text-black"
              >
                {{ diagnosisStore.selectedSymptomCodes.length }}/{{ symptoms.length }}
              </span>
            </div>

            <div
              v-if="selectedSymptoms.length === 0"
              class="py-5 text-sm font-medium text-slate-600"
            >
              Belum ada gejala yang dipilih. Centang minimal 1 gejala di sebelah kiri untuk mulai
              perhitungan Certainty Factor.
            </div>

            <ul v-else class="max-h-72 space-y-2 overflow-y-auto py-4">
              <li
                v-for="item in selectedSymptoms"
                :key="item.code"
                class="flex items-start justify-between gap-2 rounded-xl border-2 border-black bg-[#F8FAFC] p-2.5 text-xs font-bold text-black"
              >
                <span>
                  <span class="font-mono font-black">{{ item.code }}:</span>
                  {{ item.description }}
                </span>
                <button
                  type="button"
                  :aria-label="`Hapus gejala ${item.code}`"
                  class="min-h-[32px] shrink-0 rounded-lg border-2 border-black bg-white px-2 text-xs font-black text-black hover:bg-[#FDD5BD]"
                  @click="handleToggle(item.code)"
                >
                  Hapus
                </button>
              </li>
            </ul>

            <p
              v-if="validationError"
              role="alert"
              class="mb-4 rounded-xl border-3 border-black bg-[#FF823A] p-3 text-sm font-black text-black"
            >
              {{ validationError }}
            </p>

            <div class="space-y-3 border-t-4 border-black pt-4">
              <button
                type="button"
                class="min-h-[48px] w-full rounded-2xl border-4 border-black bg-[#BC84EE] px-5 py-3 text-base font-black text-black shadow-[6px_6px_0px_#000000] transition-transform duration-150 hover:-translate-y-0.5"
                @click="handleSubmit"
              >
                Proses Diagnosis
              </button>

              <button
                type="button"
                :disabled="!diagnosisStore.hasSelection"
                class="min-h-[44px] w-full rounded-xl border-3 border-black bg-white px-4 py-2 text-sm font-black text-black transition-colors hover:bg-slate-100 disabled:opacity-45"
                @click="handleReset"
              >
                Reset Pilihan
              </button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>
