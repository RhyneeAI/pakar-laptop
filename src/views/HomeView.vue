<script setup>
import PageHeader from '@/components/common/PageHeader.vue'
</script>

<template>
  <section class="space-y-6">
    <PageHeader
      title="Sistem Pakar Diagnosis Kerusakan Laptop"
      subtitle="Identifikasi awal kerusakan hardware dan sistem operasi menggunakan metode Certainty Factor."
    />

    <div class="rounded-lg border border-slate-200 bg-white p-6">
      <p class="text-slate-700">
        Pilih gejala yang dialami oleh laptop Anda untuk mendapatkan perkiraan kerusakan, tingkat
        keyakinan, serta saran penanganan awal.
      </p>
      <div class="mt-4 flex flex-wrap gap-3">
        <RouterLink
          :to="{ name: 'diagnosis' }"
          class="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Mulai Diagnosis
        </RouterLink>
        <RouterLink
          :to="{ name: 'knowledge-base' }"
          class="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Lihat Basis Pengetahuan
        </RouterLink>
      </div>
    </div>
  </section>
</template>
