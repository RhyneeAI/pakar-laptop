<script setup>
const year = new Date().getFullYear()

const footerLinks = [
  { to: { name: 'home' }, label: 'Beranda' },
  { to: { name: 'diagnosis' }, label: 'Diagnosis' },
  { to: { name: 'knowledge-base' }, label: 'Basis Pengetahuan' },
  { to: { name: 'history' }, label: 'Riwayat' },
  { to: { name: 'about' }, label: 'Tentang' },
]
</script>

<template>
  <footer class="border-t-8 border-[#BC84EE] bg-slate-900 px-4 pt-14 pb-10 text-white sm:px-6">
    <div class="mx-auto grid max-w-7xl grid-cols-1 gap-10 pb-12 md:grid-cols-2">
      <div class="space-y-4">
        <RouterLink
          :to="{ name: 'home' }"
          class="inline-flex min-h-[44px] items-center gap-3 rounded-lg focus-visible:outline-[#DCFD8B]"
        >
          <span
            class="flex h-10 w-10 items-center justify-center rounded-xl border-3 border-black bg-[#DCFD8B] shadow-[3px_3px_0px_#000000]"
            aria-hidden="true"
          >
            <svg
              class="h-5 w-5 text-black"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
            >
              <rect x="3" y="4" width="18" height="12" rx="2" />
              <path d="M2 20h20" stroke-linecap="round" />
              <path
                d="M8 10h2l1.5-2.5L13 12.5 14.5 10H16"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>
          <span class="font-display text-xl font-bold text-white">PakarLaptop</span>
        </RouterLink>
        <p class="max-w-xl text-sm leading-relaxed text-slate-300">
          Sistem pakar diagnosis awal kerusakan laptop berbasis web dengan metode Certainty Factor.
          Hasil persentase merupakan tingkat keyakinan aturan pakar dan tidak menggantikan
          pemeriksaan langsung oleh teknisi.
        </p>
      </div>

      <nav aria-label="Navigasi footer" class="flex flex-col md:items-end md:justify-center">
        <p class="mb-3 text-xs font-bold tracking-wider text-[#DCFD8B] uppercase">Menu Aplikasi</p>
        <ul class="flex flex-wrap gap-2.5">
          <li v-for="link in footerLinks" :key="link.label">
            <RouterLink
              :to="link.to"
              class="inline-flex min-h-[44px] items-center rounded-xl border-2 border-slate-700 bg-slate-800 px-4 py-2 text-sm font-bold text-slate-100 transition-colors hover:border-[#DCFD8B] hover:text-[#DCFD8B] focus-visible:outline-[#DCFD8B]"
            >
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>
    </div>

    <div class="mx-auto flex max-w-7xl items-center justify-end border-t-4 border-slate-700 pt-6">
      <p class="text-sm font-semibold text-slate-300">© {{ year }} RhyneeAI</p>
    </div>
  </footer>
</template>
