<script setup>
import { damages, rules, symptoms } from '@/data/knowledgeBase'

const stats = [
  {
    value: damages.length,
    label: 'Jenis Kerusakan',
    description: 'Mencakup komponen hardware dan sistem operasi',
  },
  {
    value: symptoms.length,
    label: 'Gejala Terdata',
    description: 'Gejala umum yang mudah diamati oleh pengguna',
  },
  {
    value: rules.length,
    label: 'Aturan Pakar',
    description: 'Dilengkapi bobot nilai MB dan MD untuk metode CF',
  },
]

const workflowSteps = [
  {
    step: '01',
    title: 'Pilih Gejala',
    description:
      'Centang satu atau lebih gejala yang sedang dialami oleh laptop Anda pada halaman diagnosis.',
  },
  {
    step: '02',
    title: 'Proses Certainty Factor',
    description:
      'Mesin inferensi menghitung dan menggabungkan nilai kepastian (MB − MD) untuk setiap hipotesis kerusakan.',
  },
  {
    step: '03',
    title: 'Hasil & Saran Awal',
    description:
      'Sistem menampilkan peringkat kemungkinan kerusakan beserta persentase keyakinan dan penanganan awal.',
  },
]
</script>

<template>
  <div class="space-y-10">
    <!-- Hero -->
    <section class="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
      <div class="max-w-3xl space-y-5">
        <span
          class="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"
        >
          Metode Certainty Factor (CF)
        </span>
        <h1 class="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Sistem Pakar Diagnosis Kerusakan Laptop
        </h1>
        <p class="text-base leading-relaxed text-slate-600 sm:text-lg">
          Identifikasi kemungkinan kerusakan pada perangkat keras maupun sistem operasi laptop Anda
          secara cepat berdasarkan gejala yang muncul, lengkap dengan persentase tingkat keyakinan
          dan saran penanganan awal.
        </p>
        <div class="flex flex-wrap gap-3 pt-1">
          <RouterLink
            :to="{ name: 'diagnosis' }"
            class="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Mulai Diagnosis
            <span aria-hidden="true">→</span>
          </RouterLink>
          <RouterLink
            :to="{ name: 'knowledge-base' }"
            class="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Lihat Basis Pengetahuan
          </RouterLink>
          <RouterLink
            :to="{ name: 'history' }"
            class="inline-flex items-center rounded-lg px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            Riwayat Diagnosis
          </RouterLink>
        </div>
      </div>

      <!-- Knowledge base summary metrics -->
      <dl class="mt-8 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-3">
        <div
          v-for="stat in stats"
          :key="stat.label"
          class="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200/70"
        >
          <dt class="text-xs font-medium uppercase tracking-wide text-slate-500">
            {{ stat.label }}
          </dt>
          <dd class="mt-1 text-2xl font-bold text-slate-900">{{ stat.value }}</dd>
          <dd class="mt-1 text-xs text-slate-600">{{ stat.description }}</dd>
        </div>
      </dl>
    </section>

    <!-- How it works -->
    <section class="space-y-4">
      <div>
        <h2 class="text-xl font-bold text-slate-900">Cara Kerja Diagnosis</h2>
        <p class="mt-1 text-sm text-slate-600">
          Tiga langkah sederhana untuk mendapatkan perkiraan awal kerusakan laptop.
        </p>
      </div>
      <div class="grid gap-4 sm:grid-cols-3">
        <article
          v-for="item in workflowSteps"
          :key="item.step"
          class="rounded-xl border border-slate-200 bg-white p-5"
        >
          <span class="text-xs font-bold tracking-wider text-blue-600"
            >LANGKAH {{ item.step }}</span
          >
          <h3 class="mt-2 text-base font-semibold text-slate-900">{{ item.title }}</h3>
          <p class="mt-1.5 text-sm leading-relaxed text-slate-600">{{ item.description }}</p>
        </article>
      </div>
    </section>

    <!-- Supported damages -->
    <section class="space-y-4">
      <div class="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 class="text-xl font-bold text-slate-900">Cakupan Kerusakan</h2>
          <p class="mt-1 text-sm text-slate-600">
            Jenis kerusakan yang dapat didiagnosis oleh sistem saat ini.
          </p>
        </div>
        <RouterLink
          :to="{ name: 'knowledge-base' }"
          class="text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          Detail aturan & bobot →
        </RouterLink>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="damage in damages"
          :key="damage.code"
          class="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
        >
          <div>
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-xs font-semibold text-slate-500">{{ damage.code }}</span>
              <span
                :class="
                  damage.category === 'hardware'
                    ? 'bg-amber-50 text-amber-700'
                    : 'bg-indigo-50 text-indigo-700'
                "
                class="rounded-full px-2.5 py-0.5 text-xs font-medium capitalize"
              >
                {{ damage.category }}
              </span>
            </div>
            <h3 class="mt-2 text-base font-semibold text-slate-900">{{ damage.name }}</h3>
            <p class="mt-1.5 text-sm leading-relaxed text-slate-600">{{ damage.description }}</p>
          </div>
        </article>
      </div>
    </section>

    <!-- Disclaimer -->
    <section
      class="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-900 sm:p-5"
    >
      <p class="font-semibold">Catatan Penting</p>
      <p class="mt-1 leading-relaxed text-amber-800">
        Persentase hasil perhitungan merupakan tingkat keyakinan sistem berdasarkan basis
        pengetahuan, bukan probabilitas statistik. Hasil ini ditujukan sebagai informasi awal dan
        tidak menggantikan pemeriksaan langsung oleh teknisi profesional.
      </p>
    </section>
  </div>
</template>
