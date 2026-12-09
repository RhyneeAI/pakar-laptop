<script setup>
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-slate-200 bg-white">
    <div class="mx-auto max-w-5xl px-4 py-4 text-center text-xs text-slate-500">
      © {{ year }} Teknik Informatika, Universitas Suryakancana. Hasil diagnosis bersifat awal dan
      tidak menggantikan pemeriksaan teknisi.
    </div>
  </footer>
</template>
