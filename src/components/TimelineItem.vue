<script setup lang="ts">
import type { Job } from '../data/profile'

defineProps<{ job: Job }>()
</script>

<template>
  <div v-reveal class="relative pb-10 pl-8 last:pb-0 before:absolute before:top-1.5 before:-left-[.55rem] before:size-3.5 before:rounded-full before:border-[3px] before:border-brand before:bg-[#f6f6fc] dark:before:bg-[#0a0d1f] dark:before:border-brand-light">
    <div class="flex flex-wrap items-baseline justify-between gap-x-4">
      <h3 class="font-display text-xl font-bold">{{ job.role }}</h3>
      <span class="text-slate-500 dark:text-slate-400">{{ job.period }}</span>
    </div>
    <p class="mb-2 font-semibold text-brand dark:text-brand-light">{{ job.org }}</p>
    <ul class="list-disc space-y-1.5 pl-5 marker:text-brand">
      <li v-for="p in job.points" :key="p">{{ p }}</li>
    </ul>
  </div>
</template>
