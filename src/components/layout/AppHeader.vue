<script setup>
import { ref } from 'vue'

const isMenuOpen = ref(false)

const navItems = [
  { to: { name: 'home' }, label: 'Beranda' },
  { to: { name: 'diagnosis' }, label: 'Diagnosis' },
  { to: { name: 'knowledge-base' }, label: 'Basis Pengetahuan' },
  { to: { name: 'history' }, label: 'Riwayat' },
  { to: { name: 'about' }, label: 'Tentang' },
]

function closeMenu() {
  isMenuOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
    <nav class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-3.5">
      <RouterLink
        :to="{ name: 'home' }"
        class="flex items-center gap-2.5 text-base font-bold text-slate-900"
        @click="closeMenu"
      >
        <span
          class="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-xs font-extrabold text-white"
          aria-hidden="true"
        >
          CF
        </span>
        <span>Sistem Pakar Laptop</span>
      </RouterLink>

      <button
        type="button"
        class="inline-flex items-center justify-center rounded-md border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 sm:hidden"
        aria-label="Buka menu navigasi"
        :aria-expanded="isMenuOpen"
        @click="isMenuOpen = !isMenuOpen"
      >
        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path
            v-if="!isMenuOpen"
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M4 6h16M4 12h16M4 18h16"
          />
          <path v-else stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <ul
        :class="isMenuOpen ? 'flex w-full flex-col pt-2' : 'hidden'"
        class="gap-1 text-sm sm:flex sm:w-auto sm:flex-row sm:items-center sm:pt-0"
      >
        <li v-for="item in navItems" :key="item.label">
          <RouterLink
            :to="item.to"
            class="block rounded-md px-3 py-2 font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
            exact-active-class="bg-blue-50 text-blue-700"
            @click="closeMenu"
          >
            {{ item.label }}
          </RouterLink>
        </li>
      </ul>
    </nav>
  </header>
</template>
