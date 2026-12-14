<script setup>
import { computed, ref } from 'vue'
import { damages, rules, symptoms } from '@/data/knowledgeBase'
import { diagnose } from '@/engine/certaintyFactor'

const symptomByCode = new Map(symptoms.map((s) => [s.code, s]))

const selectedCode = ref(damages[0].code)

const activeDamage = computed(
  () => damages.find((d) => d.code === selectedCode.value) ?? damages[0],
)

const activeSymptoms = computed(() =>
  rules
    .filter((r) => r.damageCode === activeDamage.value.code)
    .map((r) => symptomByCode.get(r.symptomCode))
    .filter(Boolean),
)

const summaryMetrics = [
  {
    value: damages.length,
    label: 'Jenis Kerusakan',
    bgClass: 'bg-[#DCFD8B] -rotate-1',
  },
  {
    value: symptoms.length,
    label: 'Gejala Terdata',
    bgClass: 'bg-[#BC84EE] rotate-1',
  },
  {
    value: rules.length,
    label: 'Aturan Pakar',
    bgClass: 'bg-white -rotate-1',
  },
]

const sampleInputCodes = ['G04', 'G05', 'G15']
const sampleInputSymptoms = sampleInputCodes.map((code) => symptomByCode.get(code)).filter(Boolean)
const sampleResults = diagnose(sampleInputCodes)

const inferenceStages = [
  {
    step: '01',
    title: 'Pilih Gejala yang Dialami',
    detail:
      'Pengguna mencentang satu atau lebih gejala dari 18 indikator kerusakan fisik dan sistem operasi yang tersedia.',
  },
  {
    step: '02',
    title: 'Hitung Bobot Aturan (MB - MD)',
    detail:
      'Setiap aturan yang cocok mengambil nilai Certainty Factor pakar dari selisih Measure of Belief (MB) dan Measure of Disbelief (MD).',
  },
  {
    step: '03',
    title: 'Gabungkan CF & Tampilkan Solusi',
    detail:
      'Nilai CF yang mengarah ke kerusakan yang sama digabung bertahap, diurutkan dari persentase tertinggi, lalu dilengkapi saran penanganan awal.',
  },
]

const hardwareDamages = damages.filter((d) => d.category === 'hardware')
const softwareDamages = damages.filter((d) => d.category === 'software')

function ruleCountFor(damageCode) {
  return rules.filter((r) => r.damageCode === damageCode).length
}
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="bg-dot-grid border-b-4 border-black">
      <div
        class="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20"
      >
        <div class="space-y-6 lg:col-span-7">
          <h1
            class="font-display text-[clamp(2.2rem,6vw,4.5rem)] leading-[1.08] font-black tracking-tight text-slate-900 uppercase"
          >
            Diagnosis
            <span
              class="my-1.5 inline-block rotate-2 border-4 border-black bg-[#DCFD8B] px-3.5 py-1 text-black shadow-[6px_6px_0px_#000000] sm:shadow-[8px_8px_0px_#000000]"
            >
              Kerusakan
            </span>
            <br />
            Laptop
          </h1>

          <p
            class="max-w-xl border-l-4 border-[#BC84EE] pl-4 text-base leading-relaxed font-bold text-slate-800 sm:text-xl"
          >
            Identifikasi awal gangguan perangkat keras dan sistem operasi berdasarkan gejala yang
            Anda alami menggunakan metode Certainty Factor.
          </p>

          <div class="flex flex-wrap gap-3.5 pt-2">
            <RouterLink
              :to="{ name: 'diagnosis' }"
              class="inline-flex min-h-[48px] items-center rounded-2xl border-4 border-black bg-[#BC84EE] px-6 py-3 text-base font-black text-black shadow-[6px_6px_0px_#000000] transition-transform duration-200 hover:-translate-x-0.5 hover:-translate-y-1 sm:px-7 sm:text-lg"
            >
              Mulai Diagnosis
            </RouterLink>
            <RouterLink
              :to="{ name: 'knowledge-base' }"
              class="inline-flex min-h-[48px] items-center rounded-2xl border-4 border-black bg-white px-6 py-3 text-base font-black text-black shadow-[6px_6px_0px_#000000] transition-transform duration-200 hover:-translate-x-0.5 hover:-translate-y-1 sm:text-lg"
            >
              Basis Pengetahuan
            </RouterLink>
            <RouterLink
              :to="{ name: 'history' }"
              class="inline-flex min-h-[48px] items-center rounded-2xl border-4 border-black bg-[#DCFD8B] px-6 py-3 text-base font-black text-black shadow-[6px_6px_0px_#000000] transition-transform duration-200 hover:-translate-x-0.5 hover:-translate-y-1 sm:text-lg"
            >
              Riwayat
            </RouterLink>
          </div>
        </div>

        <!-- Interactive Laptop Component Explorer -->
        <div class="lg:col-span-5">
          <div
            class="overflow-hidden rounded-[2rem] border-4 border-black bg-white shadow-[10px_10px_0px_#BC84EE] sm:shadow-[12px_12px_0px_#BC84EE]"
          >
            <div class="border-b-4 border-black bg-[#FDD5BD] p-5 sm:p-6">
              <div class="mb-4 flex items-center justify-between gap-2">
                <p class="font-display text-sm font-extrabold tracking-wide text-black uppercase">
                  Peta Komponen Diagnosis
                </p>
                <span
                  class="rounded-full border-2 border-black bg-white px-3 py-0.5 text-xs font-black text-black"
                >
                  {{ activeDamage.code }}
                </span>
              </div>

              <!-- Custom Laptop Hardware Schematic -->
              <div class="mb-4 flex justify-center">
                <svg
                  class="h-28 w-48 text-black"
                  viewBox="0 0 220 130"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="26"
                    y="10"
                    width="168"
                    height="88"
                    rx="10"
                    fill="#FFFFFF"
                    stroke="#000000"
                    stroke-width="4"
                  />
                  <rect
                    x="38"
                    y="22"
                    width="144"
                    height="64"
                    rx="5"
                    :fill="activeDamage.category === 'software' ? '#BC84EE' : '#DCFD8B'"
                    stroke="#000000"
                    stroke-width="3"
                  />
                  <path
                    d="M66 54h18l10-16 14 28 10-12h36"
                    stroke="#000000"
                    stroke-width="3.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M12 102h196l10 18H2l10-18z"
                    fill="#FFFFFF"
                    stroke="#000000"
                    stroke-width="4"
                    stroke-linejoin="round"
                  />
                  <rect x="92" y="109" width="36" height="5" rx="2.5" fill="#000000" />
                </svg>
              </div>

              <div class="flex flex-wrap gap-2" role="group" aria-label="Pilih komponen laptop">
                <button
                  v-for="item in damages"
                  :key="item.code"
                  type="button"
                  :aria-pressed="selectedCode === item.code"
                  :class="
                    selectedCode === item.code
                      ? 'bg-[#DCFD8B] shadow-[3px_3px_0px_#000000]'
                      : 'bg-white hover:bg-slate-100'
                  "
                  class="min-h-[44px] rounded-xl border-2 border-black px-3 py-1.5 text-xs font-extrabold text-black transition-transform duration-150 hover:-translate-y-0.5"
                  @click="selectedCode = item.code"
                >
                  {{ item.code }}
                </button>
              </div>
            </div>

            <div class="p-5 sm:p-6" data-testid="explorer-detail">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h2 class="font-display text-lg font-extrabold text-black">
                  {{ activeDamage.name }}
                </h2>
                <span
                  class="rounded-full border-2 border-black px-2.5 py-0.5 text-xs font-extrabold uppercase"
                  :class="activeDamage.category === 'hardware' ? 'bg-[#FDD5BD]' : 'bg-[#BC84EE]'"
                >
                  {{ activeDamage.category }}
                </span>
              </div>
              <p class="mt-1.5 text-sm leading-relaxed font-medium text-slate-700">
                {{ activeDamage.description }}
              </p>
              <div class="mt-3 border-t-2 border-dashed border-slate-300 pt-3">
                <p class="text-xs font-extrabold tracking-wide text-slate-700 uppercase">
                  Gejala terkait ({{ activeSymptoms.length }}):
                </p>
                <ul class="mt-1.5 space-y-1 text-xs font-semibold text-slate-800">
                  <li v-for="symptom in activeSymptoms" :key="symptom.code">
                    <span class="font-mono font-bold text-black">{{ symptom.code }}:</span>
                    {{ symptom.description }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Peach Summary Band -->
    <section class="bg-peach-grid border-b-4 border-black px-4 py-12 sm:px-6 md:py-14">
      <dl class="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-3 md:gap-8">
        <div
          v-for="metric in summaryMetrics"
          :key="metric.label"
          :class="metric.bgClass"
          class="rounded-2xl border-4 border-black p-6 text-center shadow-[8px_8px_0px_#000000] transition-transform duration-200 hover:rotate-0 hover:-translate-y-1"
        >
          <dd class="font-display text-5xl font-black text-black md:text-6xl">
            {{ metric.value }}
          </dd>
          <dt class="mt-2 text-sm font-black tracking-wider text-black uppercase">
            {{ metric.label }}
          </dt>
        </div>
      </dl>
    </section>

    <!-- How CF Works + Real Worked Example -->
    <section class="bg-dot-grid border-b-4 border-black px-4 py-16 sm:px-6 md:py-20">
      <div class="mx-auto max-w-7xl space-y-10">
        <div>
          <h2
            class="font-display relative z-0 isolate inline-block text-3xl font-black text-black uppercase sm:text-5xl"
          >
            Cara Kerja Metode CF
            <span
              class="absolute -bottom-1.5 left-0 -z-10 h-4 w-full -rotate-1 border-2 border-black bg-[#FF823A] shadow-[4px_4px_0px_#000000]"
              aria-hidden="true"
            />
          </h2>
          <p class="mt-4 max-w-2xl text-base font-semibold text-slate-700 sm:text-lg">
            Sistem menggabungkan keyakinan pakar dari setiap gejala terpilih untuk memeringkat
            kemungkinan kerusakan paling relevan.
          </p>
        </div>

        <div class="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <!-- Asymmetric editorial step flow -->
          <ol class="space-y-6 lg:col-span-6">
            <li
              v-for="stage in inferenceStages"
              :key="stage.step"
              class="flex items-start gap-4 border-b-2 border-dashed border-slate-300 pb-6 last:border-b-0 last:pb-0"
            >
              <span
                class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-3 border-black bg-[#DCFD8B] font-display text-lg font-black text-black shadow-[4px_4px_0px_#000000]"
              >
                {{ stage.step }}
              </span>
              <div>
                <h3 class="font-display text-xl font-extrabold text-black">{{ stage.title }}</h3>
                <p class="mt-1.5 text-sm leading-relaxed font-medium text-slate-700 sm:text-base">
                  {{ stage.detail }}
                </p>
              </div>
            </li>
          </ol>

          <!-- Live worked example computed from engine -->
          <div
            class="rounded-2xl border-4 border-black bg-white p-6 shadow-[8px_8px_0px_#000000] lg:col-span-6"
          >
            <div
              class="flex flex-wrap items-center justify-between gap-2 border-b-4 border-black pb-4"
            >
              <div>
                <h3 class="font-display text-xl font-black text-black">Contoh Kasus Perhitungan</h3>
                <p class="text-xs font-bold text-slate-600">
                  Dihitung langsung oleh mesin inferensi
                </p>
              </div>
              <span
                class="rounded-full border-2 border-black bg-[#DCFD8B] px-3 py-1 text-xs font-black text-black"
              >
                3 Gejala
              </span>
            </div>

            <div class="mt-4 space-y-2">
              <p class="text-xs font-extrabold tracking-wide text-slate-700 uppercase">
                Gejala Masukan:
              </p>
              <ul class="space-y-1.5 text-sm font-semibold text-slate-800">
                <li v-for="symptom in sampleInputSymptoms" :key="symptom.code" class="flex gap-2">
                  <span
                    class="shrink-0 rounded-md border-2 border-black bg-[#FDD5BD] px-2 py-0.5 font-mono text-xs font-black text-black"
                  >
                    {{ symptom.code }}
                  </span>
                  <span>{{ symptom.description }}</span>
                </li>
              </ul>
            </div>

            <div class="mt-5 space-y-3 border-t-2 border-dashed border-slate-300 pt-4">
              <p class="text-xs font-extrabold tracking-wide text-slate-700 uppercase">
                Hasil Peringkat CF:
              </p>
              <div
                v-for="(result, index) in sampleResults"
                :key="result.damage.code"
                class="space-y-1"
              >
                <div class="flex items-center justify-between text-sm font-bold text-black">
                  <span>{{ result.damage.name }} ({{ result.damage.code }})</span>
                  <span class="font-mono font-black">{{ result.percentage }}%</span>
                </div>
                <div
                  class="h-3.5 w-full overflow-hidden rounded-full border-2 border-black bg-slate-100"
                >
                  <div
                    class="h-full border-r-2 border-black"
                    :class="index === 0 ? 'bg-[#BC84EE]' : 'bg-[#DCFD8B]'"
                    :style="{ width: `${result.percentage}%` }"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Supported Damages: Hardware Grid + Featured Software Band -->
    <section class="border-b-4 border-black bg-white px-4 py-16 sm:px-6 md:py-20">
      <div class="mx-auto max-w-7xl space-y-10">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              class="font-display relative z-0 isolate inline-block text-3xl font-black text-black uppercase sm:text-5xl"
            >
              Cakupan Kerusakan
              <span
                class="absolute -bottom-1.5 left-0 -z-10 h-4 w-full -rotate-1 border-2 border-black bg-[#BC84EE] shadow-[4px_4px_0px_#000000]"
                aria-hidden="true"
              />
            </h2>
            <p class="mt-4 max-w-2xl text-base font-semibold text-slate-700 sm:text-lg">
              Enam komponen perangkat keras dan satu kelompok kerusakan sistem operasi yang tercakup
              dalam basis pengetahuan.
            </p>
          </div>

          <RouterLink
            :to="{ name: 'knowledge-base' }"
            class="inline-flex min-h-[44px] items-center rounded-xl border-3 border-black bg-white px-4 py-2 text-sm font-black text-black shadow-[4px_4px_0px_#000000] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#DCFD8B]"
          >
            Lihat Detail Aturan
          </RouterLink>
        </div>

        <!-- 6 Hardware Components -->
        <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="damage in hardwareDamages"
            :key="damage.code"
            class="flex flex-col justify-between rounded-2xl border-4 border-black bg-[#F8FAFC] p-6 shadow-[6px_6px_0px_#000000] transition-transform duration-200 hover:-translate-y-1"
          >
            <div>
              <div class="flex items-center justify-between gap-2">
                <span
                  class="rounded-lg border-2 border-black bg-[#FDD5BD] px-2.5 py-0.5 font-mono text-xs font-black text-black"
                >
                  {{ damage.code }}
                </span>
                <span class="text-xs font-extrabold text-slate-700">
                  {{ ruleCountFor(damage.code) }} aturan
                </span>
              </div>
              <h3 class="mt-3 font-display text-xl font-extrabold text-black">
                {{ damage.name }}
              </h3>
              <p class="mt-2 text-sm leading-relaxed font-medium text-slate-700">
                {{ damage.description }}
              </p>
            </div>
          </article>
        </div>

        <!-- Featured Software Band (K07) -->
        <article
          v-for="damage in softwareDamages"
          :key="damage.code"
          class="flex flex-col justify-between gap-6 rounded-2xl border-4 border-black bg-[#DCFD8B] p-6 shadow-[8px_8px_0px_#000000] sm:p-8 lg:flex-row lg:items-center"
        >
          <div class="max-w-3xl space-y-2">
            <div class="flex flex-wrap items-center gap-2.5">
              <span
                class="rounded-lg border-2 border-black bg-white px-2.5 py-0.5 font-mono text-xs font-black text-black"
              >
                {{ damage.code }}
              </span>
              <span
                class="rounded-full border-2 border-black bg-[#BC84EE] px-3 py-0.5 text-xs font-black text-black uppercase"
              >
                Software
              </span>
              <span class="text-xs font-extrabold text-black">
                {{ ruleCountFor(damage.code) }} aturan pakar
              </span>
            </div>
            <h3 class="font-display text-2xl font-black text-black">{{ damage.name }}</h3>
            <p class="text-sm leading-relaxed font-semibold text-slate-900 sm:text-base">
              {{ damage.description }}
            </p>
          </div>
          <RouterLink
            :to="{ name: 'diagnosis' }"
            class="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-xl border-4 border-black bg-white px-6 py-3 text-sm font-black text-black shadow-[4px_4px_0px_#000000] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#FDD5BD]"
          >
            Periksa Gejala OS
          </RouterLink>
        </article>
      </div>
    </section>

    <!-- Disclaimer + Closing CTA -->
    <section class="bg-dot-grid px-4 py-14 sm:px-6">
      <div
        class="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-2xl border-4 border-black bg-white p-6 shadow-[8px_8px_0px_#000000] sm:p-8 md:flex-row md:items-center"
      >
        <div class="max-w-2xl space-y-2">
          <h2 class="font-display text-xl font-black text-black sm:text-2xl">
            Catatan Sebelum Memulai Diagnosis
          </h2>
          <p class="text-sm leading-relaxed font-medium text-slate-700 sm:text-base">
            Persentase keyakinan berasal dari bobot aturan pakar, bukan probabilitas statistik.
            Untuk kondisi darurat seperti baterai menggembung atau laptop terkena cairan, segera
            bawa ke teknisi.
          </p>
        </div>
        <RouterLink
          :to="{ name: 'diagnosis' }"
          class="inline-flex min-h-[48px] shrink-0 items-center rounded-2xl border-4 border-black bg-[#FF823A] px-7 py-3 text-base font-black text-black shadow-[6px_6px_0px_#000000] transition-transform duration-200 hover:-translate-x-0.5 hover:-translate-y-1"
        >
          Mulai Diagnosis Sekarang
        </RouterLink>
      </div>
    </section>
  </div>
</template>
