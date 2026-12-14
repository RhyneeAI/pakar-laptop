<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import PageHeader from '@/components/common/PageHeader.vue'
import { damages, symptoms } from '@/data/knowledgeBase'
import { useDiagnosisStore } from '@/stores/diagnosis'
import { useHistoryStore } from '@/stores/history'

const router = useRouter()
const diagnosisStore = useDiagnosisStore()
const historyStore = useHistoryStore()

const confirmClear = ref(false)

const damageByCode = new Map(damages.map((d) => [d.code, d]))
const symptomByCode = new Map(symptoms.map((s) => [s.code, s]))

const dateFormatter = new Intl.DateTimeFormat('id-ID', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

function formatDate(isoString) {
  return dateFormatter.format(new Date(isoString))
}

function damageName(code) {
  return damageByCode.get(code)?.name ?? code
}

function symptomLabel(code) {
  return symptomByCode.get(code)?.description ?? code
}

function openResult(entry) {
  diagnosisStore.loadFromSymptoms(entry.selectedSymptomCodes)
  router.push({ name: 'result' })
}

function handleClearAll() {
  historyStore.clear()
  confirmClear.value = false
}
</script>

<template>
  <div class="bg-dot-grid min-h-full">
    <section class="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-12">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <PageHeader
          title="Riwayat Diagnosis"
          subtitle="Catatan hasil diagnosis sebelumnya yang tersimpan secara lokal di browser Anda."
          accent-class="bg-[#BC84EE]"
        />

        <div v-if="historyStore.entries.length > 0" class="mb-8 flex flex-wrap items-center gap-2">
          <button
            v-if="!confirmClear"
            type="button"
            class="min-h-[44px] rounded-xl border-3 border-black bg-white px-4 py-2 text-sm font-black text-black shadow-[4px_4px_0px_#000000] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#FDD5BD]"
            @click="confirmClear = true"
          >
            Hapus Semua Riwayat
          </button>

          <template v-else>
            <span class="text-xs font-extrabold text-black">Yakin hapus semua?</span>
            <button
              type="button"
              class="min-h-[44px] rounded-xl border-3 border-black bg-[#FF823A] px-4 py-2 text-sm font-black text-black shadow-[3px_3px_0px_#000000]"
              @click="handleClearAll"
            >
              Ya, Hapus
            </button>
            <button
              type="button"
              class="min-h-[44px] rounded-xl border-3 border-black bg-white px-4 py-2 text-sm font-black text-black"
              @click="confirmClear = false"
            >
              Batal
            </button>
          </template>
        </div>
      </div>

      <!-- Empty state -->
      <div
        v-if="historyStore.entries.length === 0"
        class="rounded-2xl border-4 border-black bg-white p-8 text-center shadow-[8px_8px_0px_#000000]"
      >
        <h2 class="font-display text-2xl font-black text-black">Belum Ada Riwayat Diagnosis</h2>
        <p class="mx-auto mt-2 max-w-lg text-sm font-medium text-slate-700 sm:text-base">
          Setiap kali Anda memproses diagnosis, hasilnya otomatis disimpan di perangkat ini agar
          mudah dilihat kembali.
        </p>
        <RouterLink
          :to="{ name: 'diagnosis' }"
          class="mt-6 inline-flex min-h-[48px] items-center rounded-2xl border-4 border-black bg-[#DCFD8B] px-7 py-3 text-base font-black text-black shadow-[6px_6px_0px_#000000] transition-transform duration-150 hover:-translate-y-0.5"
        >
          Mulai Diagnosis Pertama
        </RouterLink>
      </div>

      <!-- History list -->
      <ul v-else class="space-y-5">
        <li
          v-for="entry in historyStore.entries"
          :key="entry.id"
          class="rounded-2xl border-4 border-black bg-white p-6 shadow-[6px_6px_0px_#000000]"
        >
          <div
            class="flex flex-col justify-between gap-4 border-b-2 border-dashed border-slate-300 pb-4 sm:flex-row sm:items-center"
          >
            <div>
              <p class="text-xs font-extrabold tracking-wide text-slate-600 uppercase">
                {{ formatDate(entry.createdAt) }}
              </p>
              <h2 class="mt-1 font-display text-xl font-black text-black">
                {{
                  entry.results[0]
                    ? `${damageName(entry.results[0].damageCode)} (${entry.results[0].damageCode})`
                    : 'Tidak ada kecocokan'
                }}
              </h2>
            </div>

            <div class="flex flex-wrap items-center gap-3">
              <span
                v-if="entry.results[0]"
                class="rounded-xl border-3 border-black bg-[#DCFD8B] px-4 py-1.5 font-display text-xl font-black text-black"
              >
                {{ entry.results[0].percentage }}%
              </span>
              <span
                class="rounded-full border-2 border-black bg-[#FDD5BD] px-3 py-1 text-xs font-black text-black"
              >
                {{ entry.selectedSymptomCodes.length }} gejala
              </span>
            </div>
          </div>

          <div class="mt-4 flex flex-wrap gap-2">
            <span
              v-for="code in entry.selectedSymptomCodes"
              :key="code"
              :title="symptomLabel(code)"
              class="rounded-lg border-2 border-black bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs font-bold text-black"
            >
              {{ code }}
            </span>
          </div>

          <div class="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              class="min-h-[44px] rounded-xl border-3 border-black bg-[#BC84EE] px-5 py-2 text-sm font-black text-black shadow-[4px_4px_0px_#000000] transition-transform duration-150 hover:-translate-y-0.5"
              @click="openResult(entry)"
            >
              Buka Detail Hasil
            </button>
            <button
              type="button"
              class="min-h-[44px] rounded-xl border-3 border-black bg-white px-4 py-2 text-sm font-black text-black hover:bg-[#FDD5BD]"
              @click="historyStore.removeEntry(entry.id)"
            >
              Hapus
            </button>
          </div>
        </li>
      </ul>
    </section>
  </div>
</template>
