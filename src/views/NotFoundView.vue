<script setup>
import PageHeader from '@/components/common/PageHeader.vue'
</script>

<template>
  <section class="mx-auto max-w-6xl space-y-4 px-4 py-10 sm:px-6">
    <PageHeader
      title="Halaman Tidak Ditemukan"
      subtitle="Alamat halaman yang dituju tidak tersedia."
    />
    <RouterLink
      :to="{ name: 'home' }"
      class="inline-flex min-h-[44px] items-center rounded-xl border-4 border-black bg-[#DCFD8B] px-5 py-2.5 text-sm font-black text-black shadow-[4px_4px_0px_#000000] transition-transform duration-150 hover:-translate-y-0.5"
    >
      Kembali ke Beranda
    </RouterLink>
  </section>
</template>
