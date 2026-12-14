<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import PageHeader from '@/components/common/PageHeader.vue'
import { symptoms } from '@/data/knowledgeBase'
import { useDiagnosisStore } from '@/stores/diagnosis'

const router = useRouter()
const diagnosisStore = useDiagnosisStore()

const symptomByCode = new Map(symptoms.map((s) => [s.code, s]))

const selectedSymptoms = computed(() =>
  diagnosisStore.selectedSymptomCodes.map((code) => symptomByCode.get(code)).filter(Boolean),
)

const primaryResult = computed(() => diagnosisStore.topResult)
const alternativeResults = computed(() => diagnosisStore.results.slice(1))

function startNewDiagnosis() {
  diagnosisStore.reset()
  router.push({ name: 'diagnosis' })
}
</script>

<template>
  <div class="bg-dot-grid min-h-full">
    <section class="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-12">
      <PageHeader
        title="Hasil Diagnosis"
        subtitle="Peringkat kemungkinan kerusakan berdasarkan kombinasi nilai Certainty Factor pakar."
        accent-class="bg-[#DCFD8B]"
      />

      <!-- Empty state -->
      <div
        v-if="!primaryResult"
        class="rounded-2xl border-4 border-black bg-white p-8 text-center shadow-[8px_8px_0px_#000000]"
      >
        <h2 class="font-display text-2xl font-black text-black">Belum Ada Data Diagnosis</h2>
        <p class="mx-auto mt-2 max-w-lg text-sm font-medium text-slate-700 sm:text-base">
          Silakan pilih minimal satu gejala pada halaman diagnosis untuk menghitung tingkat
          keyakinan kerusakan laptop Anda.
        </p>
        <RouterLink
          :to="{ name: 'diagnosis' }"
          class="mt-6 inline-flex min-h-[48px] items-center rounded-2xl border-4 border-black bg-[#BC84EE] px-7 py-3 text-base font-black text-black shadow-[6px_6px_0px_#000000] transition-transform duration-150 hover:-translate-y-0.5"
        >
          Mulai Diagnosis
        </RouterLink>
      </div>

      <!-- Result Content -->
      <div v-else class="space-y-8">
        <!-- Input symptoms recap -->
        <div class="rounded-2xl border-4 border-black bg-white p-5 shadow-[6px_6px_0px_#000000]">
          <p class="text-xs font-extrabold tracking-wide text-slate-700 uppercase">
            Gejala yang Dipilih ({{ selectedSymptoms.length }}):
          </p>
          <ul class="mt-3 flex flex-wrap gap-2">
            <li
              v-for="symptom in selectedSymptoms"
              :key="symptom.code"
              class="rounded-xl border-2 border-black bg-[#FDD5BD] px-3 py-1.5 text-xs font-bold text-black"
            >
              <span class="font-mono font-black">{{ symptom.code }}:</span>
              {{ symptom.description }}
            </li>
          </ul>
        </div>

        <!-- Primary Diagnosis Card -->
        <article
          class="rounded-2xl border-4 border-black bg-[#DCFD8B] p-6 shadow-[8px_8px_0px_#000000] sm:p-8"
        >
          <div
            class="flex flex-wrap items-start justify-between gap-4 border-b-4 border-black pb-5"
          >
            <div class="space-y-2">
              <div class="flex flex-wrap items-center gap-2">
                <span
                  class="rounded-lg border-2 border-black bg-white px-2.5 py-0.5 font-mono text-xs font-black text-black"
                >
                  {{ primaryResult.damage.code }}
                </span>
                <span
                  class="rounded-full border-2 border-black bg-[#BC84EE] px-3 py-0.5 text-xs font-black text-black uppercase"
                >
                  Diagnosis Utama
                </span>
                <span
                  class="rounded-full border-2 border-black bg-white px-3 py-0.5 text-xs font-black text-black uppercase"
                >
                  {{ primaryResult.damage.category }}
                </span>
              </div>
              <h2 class="font-display text-2xl font-black text-black sm:text-4xl">
                {{ primaryResult.damage.name }}
              </h2>
              <p class="max-w-2xl text-sm font-semibold text-slate-900 sm:text-base">
                {{ primaryResult.damage.description }}
              </p>
            </div>

            <div
              class="rounded-2xl border-4 border-black bg-white px-5 py-3 text-center shadow-[4px_4px_0px_#000000]"
            >
              <p class="font-display text-4xl font-black text-black sm:text-5xl">
                {{ primaryResult.percentage }}%
              </p>
              <p class="mt-1 text-xs font-black tracking-wide text-black uppercase">
                {{ primaryResult.interpretation }}
              </p>
            </div>
          </div>

          <div class="mt-5">
            <h3 class="font-display text-lg font-black text-black">Saran Penanganan Awal</h3>
            <ol class="mt-3 space-y-2">
              <li
                v-for="(solution, idx) in primaryResult.damage.solutions"
                :key="idx"
                class="flex items-start gap-3 text-sm font-semibold text-slate-900 sm:text-base"
              >
                <span
                  class="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-black bg-white font-mono text-xs font-black text-black"
                >
                  {{ idx + 1 }}
                </span>
                <span>{{ solution }}</span>
              </li>
            </ol>
          </div>
        </article>

        <!-- Alternative Diagnoses -->
        <section v-if="alternativeResults.length > 0" class="space-y-4">
          <h2 class="font-display text-2xl font-black text-black uppercase">
            Kemungkinan Kerusakan Lain
          </h2>
          <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
            <article
              v-for="item in alternativeResults"
              :key="item.damage.code"
              class="rounded-2xl border-4 border-black bg-white p-5 shadow-[6px_6px_0px_#000000]"
            >
              <div class="flex items-start justify-between gap-3">
                <div>
                  <div class="flex items-center gap-2">
                    <span
                      class="rounded-md border-2 border-black bg-[#FDD5BD] px-2 py-0.5 font-mono text-xs font-black text-black"
                    >
                      {{ item.damage.code }}
                    </span>
                    <span class="text-xs font-extrabold text-slate-700 uppercase">
                      {{ item.interpretation }}
                    </span>
                  </div>
                  <h3 class="mt-2 font-display text-lg font-extrabold text-black">
                    {{ item.damage.name }}
                  </h3>
                </div>
                <span class="font-display text-2xl font-black text-black">
                  {{ item.percentage }}%
                </span>
              </div>

              <div
                class="mt-3 h-3 w-full overflow-hidden rounded-full border-2 border-black bg-slate-100"
              >
                <div
                  class="h-full border-r-2 border-black bg-[#BC84EE]"
                  :style="{ width: `${item.percentage}%` }"
                />
              </div>

              <details class="mt-4">
                <summary
                  class="inline-flex min-h-[44px] items-center rounded-xl border-2 border-black bg-[#F8FAFC] px-3 py-1.5 text-xs font-black text-black hover:bg-[#DCFD8B]"
                >
                  Lihat Saran Penanganan ({{ item.damage.solutions.length }} langkah)
                </summary>
                <ol
                  class="mt-3 space-y-1.5 border-t-2 border-dashed border-slate-300 pt-3 text-xs font-semibold text-slate-800"
                >
                  <li v-for="(sol, sIdx) in item.damage.solutions" :key="sIdx">
                    {{ sIdx + 1 }}. {{ sol }}
                  </li>
                </ol>
              </details>
            </article>
          </div>
        </section>

        <!-- Calculation Steps Breakdown -->
        <section
          class="rounded-2xl border-4 border-black bg-white p-6 shadow-[8px_8px_0px_#000000]"
        >
          <h2 class="font-display text-xl font-black text-black">
            Rincian Perhitungan Certainty Factor
          </h2>
          <p class="mt-1 text-sm font-medium text-slate-700">
            Menunjukkan bobot pakar (MB - MD) tiap gejala terpilih serta hasil kombinasi
            bertahapnya.
          </p>

          <div class="mt-5 space-y-6">
            <div
              v-for="item in diagnosisStore.results"
              :key="item.damage.code"
              class="border-t-2 border-dashed border-slate-300 pt-4 first:border-t-0 first:pt-0"
            >
              <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
                <h3 class="font-display text-base font-extrabold text-black">
                  {{ item.damage.code }}: {{ item.damage.name }}
                </h3>
                <span
                  class="rounded-lg border-2 border-black bg-[#DCFD8B] px-2.5 py-0.5 font-mono text-xs font-black text-black"
                >
                  CF Akhir = {{ item.cf }} ({{ item.percentage }}%)
                </span>
              </div>

              <div class="overflow-x-auto">
                <table class="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr class="border-b-2 border-black text-xs font-black text-black uppercase">
                      <th class="py-2 pr-4">Gejala</th>
                      <th class="py-2 pr-4">CF Pakar</th>
                      <th class="py-2">CF Gabungan</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr
                      v-for="step in item.steps"
                      :key="step.symptomCode"
                      class="border-b border-slate-200 font-semibold text-slate-800 last:border-b-0"
                    >
                      <td class="py-2 pr-4">
                        <span class="font-mono font-black text-black">{{ step.symptomCode }}</span>
                        <span class="ml-2 text-xs text-slate-700">
                          {{ symptomByCode.get(step.symptomCode)?.description }}
                        </span>
                      </td>
                      <td class="py-2 pr-4 font-mono text-black">{{ step.cf }}</td>
                      <td class="py-2 font-mono font-black text-black">{{ step.combinedCf }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        <!-- Actions -->
        <div class="flex flex-wrap gap-3.5">
          <button
            type="button"
            class="min-h-[48px] rounded-2xl border-4 border-black bg-[#BC84EE] px-6 py-3 text-base font-black text-black shadow-[6px_6px_0px_#000000] transition-transform duration-150 hover:-translate-y-0.5"
            @click="startNewDiagnosis"
          >
            Diagnosis Ulang
          </button>
          <RouterLink
            :to="{ name: 'diagnosis' }"
            class="inline-flex min-h-[48px] items-center rounded-2xl border-4 border-black bg-white px-6 py-3 text-base font-black text-black shadow-[6px_6px_0px_#000000] transition-transform duration-150 hover:-translate-y-0.5"
          >
            Ubah Pilihan Gejala
          </RouterLink>
          <RouterLink
            :to="{ name: 'history' }"
            class="inline-flex min-h-[48px] items-center rounded-2xl border-4 border-black bg-[#DCFD8B] px-6 py-3 text-base font-black text-black shadow-[6px_6px_0px_#000000] transition-transform duration-150 hover:-translate-y-0.5"
          >
            Lihat Riwayat
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
