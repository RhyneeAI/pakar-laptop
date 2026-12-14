<script setup>
import PageHeader from '@/components/common/PageHeader.vue'
import { interpretations } from '@/data/knowledgeBase'

const teamMembers = [
  'Luhung Lugina',
  'Muhammad Hasby Ash Shiddiqie',
  'Charlee',
  'Ivan Destian',
  'Zahran',
]

const formulas = [
  {
    title: 'Certainty Factor Aturan Tunggal',
    expression: 'CF(H, E) = MB(H, E) - MD(H, E)',
    note: 'MB adalah Measure of Belief (tingkat kepercayaan) dan MD adalah Measure of Disbelief (tingkat ketidakpercayaan) bernilai 0 sampai 1.',
  },
  {
    title: 'Kombinasi Dua CF Positif',
    expression: 'CFcombine = CF1 + CF2 * (1 - CF1)',
    note: 'Digunakan saat kedua nilai CF bernilai >= 0. Untuk lebih dari dua gejala, kombinasi dihitung bertahap sesuai urutan kode gejala.',
  },
  {
    title: 'Kombinasi Dua CF Negatif',
    expression: 'CFcombine = CF1 + CF2 * (1 + CF1)',
    note: 'Digunakan saat kedua nilai CF bernilai kurang dari 0.',
  },
  {
    title: 'Kombinasi CF Berbeda Tanda',
    expression: 'CFcombine = (CF1 + CF2) / (1 - min(|CF1|, |CF2|))',
    note: 'Digunakan apabila satu nilai CF positif dan yang lain negatif.',
  },
]
</script>

<template>
  <div class="bg-dot-grid min-h-full">
    <section class="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 md:py-12">
      <PageHeader
        title="Tentang Sistem"
        subtitle="Sistem Pakar Diagnosis Kerusakan Laptop dengan Metode Certainty Factor."
        accent-class="bg-[#DCFD8B]"
      />

      <!-- Overview & Team -->
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <article
          class="rounded-2xl border-4 border-black bg-white p-6 shadow-[6px_6px_0px_#000000] lg:col-span-7"
        >
          <h2 class="font-display text-2xl font-black text-black">Latar Belakang Proyek</h2>
          <p class="mt-3 text-sm leading-relaxed font-medium text-slate-700 sm:text-base">
            Aplikasi ini dikembangkan untuk membantu pengguna memperoleh informasi awal mengenai
            kemungkinan kerusakan laptop berdasarkan gejala yang diamati, tanpa menggantikan
            pemeriksaan lanjutan oleh teknisi.
          </p>
          <p class="mt-3 text-sm leading-relaxed font-medium text-slate-700 sm:text-base">
            Seluruh basis pengetahuan dan perhitungan berjalan langsung di browser (client-side)
            sehingga cepat diakses dan transparan untuk diuji.
          </p>
        </article>

        <article
          class="rounded-2xl border-4 border-black bg-[#FDD5BD] p-6 shadow-[6px_6px_0px_#000000] lg:col-span-5"
        >
          <h2 class="font-display text-xl font-black text-black">Tim Penyusun</h2>
          <p class="mt-1 text-xs font-extrabold tracking-wide text-black uppercase">
            Teknik Informatika, Universitas Suryakancana (2026)
          </p>
          <ul class="mt-4 space-y-2">
            <li
              v-for="member in teamMembers"
              :key="member"
              class="rounded-xl border-2 border-black bg-white px-3.5 py-2 text-sm font-bold text-black"
            >
              {{ member }}
            </li>
          </ul>
        </article>
      </div>

      <!-- Certainty Factor Formulas -->
      <article
        class="rounded-2xl border-4 border-black bg-white p-6 shadow-[8px_8px_0px_#000000] sm:p-8"
      >
        <h2 class="font-display text-2xl font-black text-black">Rumus Metode Certainty Factor</h2>
        <div class="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div
            v-for="formula in formulas"
            :key="formula.title"
            class="rounded-xl border-3 border-black bg-[#F8FAFC] p-4"
          >
            <h3 class="font-display text-base font-extrabold text-black">{{ formula.title }}</h3>
            <p
              class="mt-2 rounded-lg border-2 border-black bg-[#DCFD8B] px-3 py-2 font-mono text-xs font-black text-black sm:text-sm"
            >
              {{ formula.expression }}
            </p>
            <p class="mt-2 text-xs leading-relaxed font-medium text-slate-700">
              {{ formula.note }}
            </p>
          </div>
        </div>

        <div class="mt-6 border-t-2 border-dashed border-slate-300 pt-5">
          <h3 class="font-display text-base font-extrabold text-black">Interpretasi Persentase</h3>
          <div class="mt-3 flex flex-wrap gap-2.5">
            <span
              v-for="item in interpretations"
              :key="item.label"
              class="rounded-xl border-2 border-black bg-white px-3.5 py-1.5 text-xs font-bold text-black"
            >
              CF &ge; {{ item.min.toFixed(2) }}: {{ item.label }}
            </span>
          </div>
        </div>
      </article>

      <!-- Disclaimer -->
      <article
        class="rounded-2xl border-4 border-black bg-[#BC84EE] p-6 shadow-[6px_6px_0px_#000000]"
      >
        <h2 class="font-display text-xl font-black text-black">Batasan & Status Data</h2>
        <p class="mt-2 text-sm leading-relaxed font-semibold text-black sm:text-base">
          Persentase hasil diagnosis merupakan tingkat keyakinan sistem berdasarkan aturan pakar,
          bukan probabilitas statistik bahwa kerusakan pasti terjadi. Bobot nilai MB dan MD saat ini
          berada pada tahap draf untuk divalidasi lebih lanjut bersama teknisi laptop.
        </p>
      </article>
    </section>
  </div>
</template>
