<script setup lang="ts">
import { ref } from "vue";
import { layers } from "../data/profile";

const active = ref(0);
const panel = ref<HTMLElement | null>(null);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

function tilt(e: PointerEvent) {
  if (reduce || !panel.value) return;
  const r = panel.value.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  panel.value.style.transform = `perspective(900px) rotateY(${
    x * 9
  }deg) rotateX(${-y * 9}deg)`;
}
function reset() {
  if (panel.value) panel.value.style.transform = "";
}
</script>

<template>
  <div class="float">
    <div
      ref="panel"
      aria-labelledby="arch-title"
      class="arch rounded-xl border border-[#343a70] bg-[#0a0e24]/85 p-5 transition-transform duration-200 ease-out will-change-transform"
      @pointermove="tilt"
      @pointerleave="reset"
    >
      <h2 id="arch-title" class="font-display text-lg font-bold">
        How MeetDoctor is structured
      </h2>
      <p class="mb-4 text-sm text-slate-400">
        Select a layer to see what it does.
      </p>
      <div
        class="grid gap-2"
        role="tablist"
        aria-label="MeetDoctor frontend layers"
      >
        <button
          v-for="(layer, i) in layers"
          :key="layer.title"
          type="button"
          role="tab"
          :aria-selected="active === i"
          @click="active = i"
          class="layer cursor-pointer rounded-md border border-l-4 p-3 text-left transition motion-reduce:transition-none"
          :class="
            active === i
              ? 'translate-x-1.5 border-brand-light bg-[#1d2560]'
              : 'border-[#343a70] bg-[#141a3f]'
          "
        >
          <b class="font-display block">{{ layer.title }}</b>
          <small class="text-slate-400">{{ layer.caption }}</small>
        </button>
      </div>
      <p
        class="mt-4 min-h-[4.6rem] text-[.95rem] text-slate-300"
        role="tabpanel"
      >
        {{ layers[active].detail }}
      </p>
    </div>
  </div>
</template>
