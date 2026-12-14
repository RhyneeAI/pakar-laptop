<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  accentClass: { type: String, default: 'bg-[#DCFD8B]' },
})
</script>

<template>
  <div class="mb-8 space-y-3">
    <h1
      class="font-display relative z-0 isolate inline-block text-3xl font-black tracking-tight text-black uppercase sm:text-5xl"
    >
      {{ title }}
      <span
        :class="accentClass"
        class="absolute -bottom-1.5 left-0 -z-10 h-3.5 w-full -rotate-1 border-2 border-black shadow-[4px_4px_0px_#000000]"
        aria-hidden="true"
      />
    </h1>
    <p
      v-if="subtitle"
      class="max-w-2xl border-l-4 border-[#BC84EE] pl-4 text-base font-semibold text-slate-700 sm:text-lg"
    >
      {{ subtitle }}
    </p>
  </div>
</template>
