<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
})
</script>

<template>
  <div class="mb-6">
    <h1 class="text-2xl font-bold text-slate-900">{{ title }}</h1>
    <p v-if="subtitle" class="mt-1 text-slate-600">{{ subtitle }}</p>
  </div>
</template>
