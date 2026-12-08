<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

const props = defineProps<{ items: string[] }>();
const index = ref(0);
let timer = 0;

onMounted(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  timer = window.setInterval(() => {
    index.value = (index.value + 1) % props.items.length;
  }, 2600);
});
onBeforeUnmount(() => clearInterval(timer));
</script>

<template>
  <span class="relative inline-block h-[1.4em] overflow-hidden align-bottom">
    <Transition name="role" mode="out-in">
      <span :key="index" class="block whitespace-nowrap">{{
        items[index]
      }}</span>
    </Transition>
  </span>
</template>
