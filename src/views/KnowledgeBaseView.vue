<script setup>
import { computed, ref } from 'vue'
import PageHeader from '@/components/common/PageHeader.vue'
import { damages, interpretations, rules, symptoms } from '@/data/knowledgeBase'
import { ruleCf } from '@/engine/certaintyFactor'

const activeTab = ref('damages')
const damageCategoryFilter = ref('all')
const symptomSearch = ref('')
const ruleDamageFilter = ref('all')

const damageByCode = new Map(damages.map((d) => [d.code, d]))
const symptomByCode = new Map(symptoms.map((s) => [s.code, s]))

const tabs = [
  { id: 'damages', label: `Kerusakan (${damages.length})` },
  { id: 'symptoms', label: `Gejala (${symptoms.length})` },
  { id: 'rules', label: `Aturan & Bobot CF (${rules.length})` },
]

const filteredDamages = computed(() => {
  if (damageCategoryFilter.value === 'all') return damages
  return damages.filter((d) => d.category === damageCategoryFilter.value)
})

const filteredSymptoms = computed(() => {
  const query = symptomSearch.value.trim().toLowerCase()
  if (!query) return symptoms
  return symptoms.filter(
    (s) => s.code.toLowerCase().includes(query) || s.description.toLowerCase().includes(query),
  )
})

const filteredRules = computed(() => {
  const list =
    ruleDamageFilter.value === 'all'
      ? rules
      : rules.filter((r) => r.damageCode === ruleDamageFilter.value)
  return list.map((rule) => ({
    ...rule,
    cf: ruleCf(rule),
    damageName: damageByCode.get(rule.damageCode)?.name ?? rule.damageCode,
    symptomText: symptomByCode.get(rule.symptomCode)?.description ?? rule.symptomCode,
  }))
})

function linkedDamagesFor(symptomCode) {
  return rules
    .filter((r) => r.symptomCode === symptomCode)
    .map((r) => ({
      code: r.damageCode,
      name: damageByCode.get(r.damageCode)?.name ?? r.damageCode,
    }))
}

function ruleCountFor(damageCode) {
  return rules.filter((r) => r.damageCode === damageCode).length
}
</script>

<template>
  <div class="bg-dot-grid min-h-full">
    <section class="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-12">
      <PageHeader
        title="Basis Pengetahuan"
        subtitle="Daftar jenis kerusakan, gejala, nilai keyakinan pakar (MB dan MD), serta skala interpretasi CF."
        accent-class="bg-[#FF823A]"
      />

      <!-- Tabs -->
      <div class="mb-6 flex flex-wrap gap-3" role="tablist" aria-label="Bagian basis pengetahuan">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          role="tab"
          type="button"
          :aria-selected="activeTab === tab.id"
          :class="
            activeTab === tab.id
              ? 'bg-[#DCFD8B] shadow-[4px_4px_0px_#000000]'
              : 'bg-white hover:bg-[#FDD5BD]'
          "
          class="min-h-[44px] rounded-xl border-3 border-black px-5 py-2.5 text-sm font-black text-black transition-transform duration-150 hover:-translate-y-0.5"
          @click="activeTab = tab.id"
        >
          {{ tab.label }}
        </button>
      </div>

      <!-- Tab 1: Damages -->
      <div v-if="activeTab === 'damages'" role="tabpanel" class="space-y-6">
        <div class="flex flex-wrap gap-2" role="group" aria-label="Filter kategori kerusakan">
          <button
            v-for="opt in [
              { id: 'all', label: 'Semua' },
              { id: 'hardware', label: 'Hardware' },
              { id: 'software', label: 'Software' },
            ]"
            :key="opt.id"
            type="button"
            :aria-pressed="damageCategoryFilter === opt.id"
            :class="
              damageCategoryFilter === opt.id
                ? 'bg-[#BC84EE] shadow-[3px_3px_0px_#000000]'
                : 'bg-white hover:bg-slate-100'
            "
            class="min-h-[44px] rounded-xl border-2 border-black px-4 py-2 text-xs font-black text-black uppercase"
            @click="damageCategoryFilter = opt.id"
          >
            {{ opt.label }}
          </button>
        </div>

        <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <article
            v-for="damage in filteredDamages"
            :key="damage.code"
            class="rounded-2xl border-4 border-black bg-white p-6 shadow-[6px_6px_0px_#000000]"
          >
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span
                  class="rounded-lg border-2 border-black bg-[#FDD5BD] px-2.5 py-0.5 font-mono text-xs font-black text-black"
                >
                  {{ damage.code }}
                </span>
                <span
                  class="rounded-full border-2 border-black px-2.5 py-0.5 text-xs font-black uppercase"
                  :class="damage.category === 'hardware' ? 'bg-[#DCFD8B]' : 'bg-[#BC84EE]'"
                >
                  {{ damage.category }}
                </span>
              </div>
              <span class="text-xs font-extrabold text-slate-700">
                {{ ruleCountFor(damage.code) }} aturan
              </span>
            </div>

            <h2 class="mt-3 font-display text-xl font-black text-black">{{ damage.name }}</h2>
            <p class="mt-1.5 text-sm leading-relaxed font-medium text-slate-700">
              {{ damage.description }}
            </p>

            <div class="mt-4 border-t-2 border-dashed border-slate-300 pt-4">
              <p class="text-xs font-extrabold tracking-wide text-slate-700 uppercase">
                Saran Penanganan Awal:
              </p>
              <ol class="mt-2 space-y-1 text-xs leading-relaxed font-semibold text-slate-800">
                <li v-for="(sol, idx) in damage.solutions" :key="idx">{{ idx + 1 }}. {{ sol }}</li>
              </ol>
            </div>
          </article>
        </div>
      </div>

      <!-- Tab 2: Symptoms -->
      <div v-else-if="activeTab === 'symptoms'" role="tabpanel" class="space-y-6">
        <div
          class="rounded-2xl border-4 border-black bg-white p-4 shadow-[6px_6px_0px_#000000] sm:p-5"
        >
          <label for="kb-symptom-search" class="block text-sm font-extrabold text-black">
            Cari Gejala (kode atau deskripsi)
          </label>
          <div class="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              id="kb-symptom-search"
              v-model="symptomSearch"
              type="search"
              placeholder="Ketik kata kunci, misalnya: layar, beep, G07..."
              class="min-h-[44px] w-full rounded-xl border-3 border-black bg-[#F8FAFC] px-4 py-2 text-sm font-semibold text-black placeholder:text-slate-500"
            />
            <button
              v-if="symptomSearch"
              type="button"
              class="min-h-[44px] shrink-0 rounded-xl border-3 border-black bg-[#FDD5BD] px-4 py-2 text-sm font-black text-black shadow-[3px_3px_0px_#000000]"
              @click="symptomSearch = ''"
            >
              Reset
            </button>
          </div>
        </div>

        <div
          v-if="filteredSymptoms.length === 0"
          class="rounded-2xl border-4 border-black bg-white p-8 text-center shadow-[6px_6px_0px_#000000]"
        >
          <p class="font-display text-lg font-extrabold text-black">
            Tidak ada gejala yang cocok dengan "{{ symptomSearch }}"
          </p>
          <button
            type="button"
            class="mt-4 inline-flex min-h-[44px] items-center rounded-xl border-3 border-black bg-[#DCFD8B] px-5 py-2 text-sm font-black text-black shadow-[4px_4px_0px_#000000]"
            @click="symptomSearch = ''"
          >
            Tampilkan Semua
          </button>
        </div>

        <ul v-else class="grid grid-cols-1 gap-4 md:grid-cols-2">
          <li
            v-for="symptom in filteredSymptoms"
            :key="symptom.code"
            class="flex flex-col justify-between gap-3 rounded-2xl border-4 border-black bg-white p-5 shadow-[6px_6px_0px_#000000]"
          >
            <div class="flex items-start gap-3">
              <span
                class="shrink-0 rounded-lg border-2 border-black bg-[#DCFD8B] px-2.5 py-1 font-mono text-xs font-black text-black"
              >
                {{ symptom.code }}
              </span>
              <p class="text-sm leading-snug font-bold text-black sm:text-base">
                {{ symptom.description }}
              </p>
            </div>

            <div class="flex flex-wrap gap-1.5 border-t-2 border-dashed border-slate-200 pt-3">
              <span
                v-for="target in linkedDamagesFor(symptom.code)"
                :key="target.code"
                class="rounded-full border-2 border-black bg-[#F8FAFC] px-2.5 py-0.5 text-xs font-bold text-slate-800"
              >
                {{ target.code }}: {{ target.name }}
              </span>
            </div>
          </li>
        </ul>
      </div>

      <!-- Tab 3: Rules + Interpretations -->
      <div v-else role="tabpanel" class="space-y-8">
        <div
          class="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter aturan berdasarkan kerusakan"
        >
          <button
            type="button"
            :aria-pressed="ruleDamageFilter === 'all'"
            :class="
              ruleDamageFilter === 'all'
                ? 'bg-[#BC84EE] shadow-[3px_3px_0px_#000000]'
                : 'bg-white hover:bg-slate-100'
            "
            class="min-h-[44px] rounded-xl border-2 border-black px-3.5 py-1.5 text-xs font-black text-black"
            @click="ruleDamageFilter = 'all'"
          >
            Semua ({{ rules.length }})
          </button>
          <button
            v-for="damage in damages"
            :key="damage.code"
            type="button"
            :aria-pressed="ruleDamageFilter === damage.code"
            :class="
              ruleDamageFilter === damage.code
                ? 'bg-[#BC84EE] shadow-[3px_3px_0px_#000000]'
                : 'bg-white hover:bg-slate-100'
            "
            class="min-h-[44px] rounded-xl border-2 border-black px-3.5 py-1.5 text-xs font-black text-black"
            @click="ruleDamageFilter = damage.code"
          >
            {{ damage.code }}
          </button>
        </div>

        <div
          class="overflow-hidden rounded-2xl border-4 border-black bg-white shadow-[8px_8px_0px_#000000]"
        >
          <div class="overflow-x-auto">
            <table class="w-full border-collapse text-left text-sm">
              <thead>
                <tr
                  class="border-b-4 border-black bg-[#FDD5BD] text-xs font-black text-black uppercase"
                >
                  <th class="px-4 py-3.5">Kerusakan</th>
                  <th class="px-4 py-3.5">Gejala</th>
                  <th class="px-4 py-3.5">MB</th>
                  <th class="px-4 py-3.5">MD</th>
                  <th class="px-4 py-3.5">CF Pakar</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="rule in filteredRules"
                  :key="`${rule.damageCode}-${rule.symptomCode}`"
                  class="border-b border-slate-200 font-semibold text-slate-800 last:border-b-0 hover:bg-[#F8FAFC]"
                >
                  <td class="px-4 py-3 whitespace-nowrap">
                    <span class="font-mono font-black text-black">{{ rule.damageCode }}</span>
                    <span class="ml-1.5 text-xs text-slate-700">{{ rule.damageName }}</span>
                  </td>
                  <td class="px-4 py-3">
                    <span class="font-mono font-black text-black">{{ rule.symptomCode }}</span>
                    <span class="ml-1.5 text-xs text-slate-700">{{ rule.symptomText }}</span>
                  </td>
                  <td class="px-4 py-3 font-mono text-black">{{ rule.mb.toFixed(1) }}</td>
                  <td class="px-4 py-3 font-mono text-black">{{ rule.md.toFixed(1) }}</td>
                  <td class="px-4 py-3">
                    <span
                      class="rounded-md border-2 border-black bg-[#DCFD8B] px-2 py-0.5 font-mono text-xs font-black text-black"
                    >
                      {{ rule.cf.toFixed(1) }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Interpretation Scale -->
        <div class="rounded-2xl border-4 border-black bg-white p-6 shadow-[6px_6px_0px_#000000]">
          <h2 class="font-display text-xl font-black text-black">
            Skala Interpretasi Nilai Certainty Factor
          </h2>
          <div class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <div
              v-for="item in interpretations"
              :key="item.label"
              class="rounded-xl border-2 border-black bg-[#F8FAFC] p-3.5"
            >
              <p class="font-mono text-xs font-black text-slate-700">
                CF &ge; {{ item.min.toFixed(2) }}
              </p>
              <p class="mt-1 font-display text-base font-extrabold text-black">{{ item.label }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
