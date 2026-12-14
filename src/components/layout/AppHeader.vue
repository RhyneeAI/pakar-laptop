<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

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

function handleKeydown(event) {
  if (event.key === 'Escape' && isMenuOpen.value) {
    closeMenu()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b-4 border-black bg-white/95 backdrop-blur-sm shadow-[0px_4px_0px_#000000]"
  >
    <nav
      aria-label="Navigasi utama"
      class="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6"
    >
      <RouterLink
        :to="{ name: 'home' }"
        class="flex min-h-[44px] items-center gap-3 rounded-lg px-1 py-1 text-black"
        @click="closeMenu"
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
        <span class="font-display text-base font-extrabold tracking-tight sm:text-lg">
          PakarLaptop
        </span>
      </RouterLink>

      <button
        type="button"
        class="inline-flex min-h-[44px] items-center gap-2 rounded-xl border-3 border-black bg-[#DCFD8B] px-3.5 py-2 text-sm font-bold text-black shadow-[3px_3px_0px_#000000] transition-transform duration-150 hover:-translate-y-0.5 md:hidden"
        aria-label="Toggle menu navigasi"
        aria-controls="primary-navigation"
        :aria-expanded="isMenuOpen"
        @click="isMenuOpen = !isMenuOpen"
      >
        <span>{{ isMenuOpen ? 'Tutup' : 'Menu' }}</span>
        <svg
          class="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2.5"
          aria-hidden="true"
        >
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
        id="primary-navigation"
        :class="isMenuOpen ? 'flex w-full flex-col border-t-2 border-slate-200 pt-3' : 'hidden'"
        class="gap-2 text-sm md:flex md:w-auto md:flex-row md:items-center md:border-t-0 md:pt-0"
      >
        <li v-for="item in navItems" :key="item.label">
          <RouterLink
            :to="item.to"
            class="flex min-h-[44px] items-center rounded-xl border-2 border-transparent px-3.5 py-2 font-bold text-slate-900 transition-all duration-150 hover:border-black hover:bg-[#FDD5BD]"
            exact-active-class="!border-black bg-[#DCFD8B] text-black shadow-[3px_3px_0px_#000000]"
            @click="closeMenu"
          >
            {{ item.label }}
          </RouterLink>
        </li>
      </ul>
    </nav>
  </header>
</template>
