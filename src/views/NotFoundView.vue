<script setup>
import PageHeader from '@/components/common/PageHeader.vue'
</script>

<template>
  <section class="space-y-4">
    <PageHeader
      title="Halaman Tidak Ditemukan"
      subtitle="Alamat halaman yang dituju tidak tersedia."
    />
    <RouterLink
      :to="{ name: 'home' }"
      class="inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
    >
      Kembali ke Beranda
    </RouterLink>
  </section>
</template>
