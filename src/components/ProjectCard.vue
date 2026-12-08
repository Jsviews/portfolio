<script setup lang="ts">
import type { Project } from "../data/profile";

defineProps<{ project: Project }>();
</script>

<template>
  <article
    v-reveal
    class="transition-shadow hover:border-brand hover:shadow-xl grid gap-6 rounded-xl border border-[#dcdcef] bg-white p-6 md:grid-cols-[1fr_1.25fr] md:gap-12 md:p-8 dark:border-[#272d57] dark:bg-[#121734]"
  >
    <div>
      <h3 class="font-display text-2xl font-bold">
        {{ project.name }}
        <span
          v-if="project.status"
          class="ml-2 align-middle rounded-full bg-orange-100 px-3 py-0.5 text-sm font-semibold text-orange-800 dark:bg-[#3a2417] dark:text-orange-300"
          >{{ project.status }}</span
        >
      </h3>
      <p class="mt-2 mb-4 font-semibold text-brand dark:text-brand-light">
        {{ project.summary }}
      </p>
      <ul class="flex flex-wrap gap-1.5">
        <li
          v-for="t in project.stack"
          :key="t"
          class="chip rounded border border-[#dcdcef] px-2.5 py-0.5 text-sm text-slate-600 dark:border-[#272d57] dark:text-slate-400"
        >
          {{ t }}
        </li>
      </ul>
      <div class="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-semibold">
        <a
          v-for="l in project.links"
          :key="l.href"
          :href="l.href"
          rel="noopener"
          class="text-brand underline underline-offset-4 dark:text-brand-light"
          >{{ l.label }}</a
        >
      </div>
    </div>
    <ul class="list-disc space-y-2 pl-5 marker:text-brand">
      <li v-for="p in project.points" :key="p">{{ p }}</li>
    </ul>
  </article>
</template>
