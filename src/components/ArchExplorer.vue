<script setup lang="ts">
import { ref } from 'vue'
import { layers } from '../data/profile'

const active = ref(0)
</script>

<template>
  <div class="arch rounded-xl border border-[#343a70] bg-[#0a0e24]/85 p-5" aria-labelledby="arch-title">
    <h2 id="arch-title" class="font-display text-lg font-bold">How MeetDoctor is structured</h2>
    <p class="mb-4 text-sm text-slate-400">Select a layer to see what it does.</p>
    <div class="grid gap-2" role="tablist" aria-label="MeetDoctor frontend layers">
      <button
        v-for="(layer, i) in layers" :key="layer.title" type="button" role="tab"
        :aria-selected="active === i" @click="active = i"
        class="layer cursor-pointer rounded-md border border-l-4 p-3 text-left transition motion-reduce:transition-none"
        :class="active === i ? 'translate-x-1.5 border-brand-light bg-[#1d2560]' : 'border-[#343a70] bg-[#141a3f]'"
      >
        <b class="font-display block">{{ layer.title }}</b>
        <small class="text-slate-400">{{ layer.caption }}</small>
      </button>
    </div>
    <p class="mt-4 min-h-[4.6rem] text-[.95rem] text-slate-300" role="tabpanel">{{ layers[active].detail }}</p>
  </div>
</template>
