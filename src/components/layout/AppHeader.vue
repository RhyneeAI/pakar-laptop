<script setup>
const navItems = [
  { to: { name: 'home' }, label: 'Beranda' },
  { to: { name: 'diagnosis' }, label: 'Diagnosis' },
  { to: { name: 'knowledge-base' }, label: 'Basis Pengetahuan' },
  { to: { name: 'history' }, label: 'Riwayat' },
  { to: { name: 'about' }, label: 'Tentang' },
]
</script>

<template>
  <header class="border-b border-slate-200 bg-white">
    <nav class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4">
      <RouterLink :to="{ name: 'home' }" class="text-lg font-bold text-blue-700">
        Sistem Pakar Laptop
      </RouterLink>
      <ul class="flex flex-wrap gap-1 text-sm">
        <li v-for="item in navItems" :key="item.label">
          <RouterLink
            :to="item.to"
            class="rounded-md px-3 py-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            exact-active-class="bg-blue-50 text-blue-700"
          >
            {{ item.label }}
          </RouterLink>
        </li>
      </ul>
    </nav>
  </header>
</template>
