<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

const canvas = ref<HTMLCanvasElement | null>(null);
let raf = 0;
let cleanup: Array<() => void> = [];

interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

onMounted(() => {
  const cv = canvas.value;
  const host = cv?.parentElement;
  const ctx = cv?.getContext("2d");
  if (!cv || !host || !ctx) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const mouse = { x: -999, y: -999 };
  let dots: Dot[] = [];
  let w = 0,
    h = 0,
    visible = true;

  function size() {
    w = host!.clientWidth;
    h = host!.clientHeight;
    cv!.width = w * dpr;
    cv!.height = h * dpr;
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(90, (w * h) / 16000));
    dots = Array.from({ length: n }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.4 + 0.8,
    }));
  }

  function draw() {
    ctx!.clearRect(0, 0, w, h);
    const rgb = document.documentElement.classList.contains("dark")
      ? "154,168,255"
      : "74,79,214";
    dots.forEach((p, i) => {
      if (!reduce) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        const dx = p.x - mouse.x,
          dy = p.y - mouse.y,
          d = dx * dx + dy * dy;
        if (d < 14400) {
          const f = (1 - Math.sqrt(d) / 120) * 0.42;
          p.x += dx * f;
          p.y += dy * f;
        }
      }
      ctx!.fillStyle = `rgba(${rgb},.8)`;
      ctx!.beginPath();
      ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx!.fill();
      for (let j = i + 1; j < dots.length; j++) {
        const q = dots[j],
          a = p.x - q.x,
          b = p.y - q.y,
          dd = a * a + b * b;
        if (dd < 17000) {
          ctx!.strokeStyle = `rgba(${rgb},${0.3 * (1 - dd / 17000)})`;
          ctx!.beginPath();
          ctx!.moveTo(p.x, p.y);
          ctx!.lineTo(q.x, q.y);
          ctx!.stroke();
        }
      }
    });
    if (!reduce && visible) raf = requestAnimationFrame(draw);
  }

  const onResize = () => {
    size();
    if (reduce) draw();
  };
  const onMove = (e: PointerEvent) => {
    const r = host.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
    host.style.setProperty("--mx", `${mouse.x}px`);
    host.style.setProperty("--my", `${mouse.y}px`);
  };
  const onLeave = () => {
    mouse.x = mouse.y = -999;
  };
  const io = new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (visible && !reduce) {
      cancelAnimationFrame(raf);
      draw();
    }
  });

  size();
  draw();
  io.observe(host);
  addEventListener("resize", onResize);
  host.addEventListener("pointermove", onMove);
  host.addEventListener("pointerleave", onLeave);
  cleanup = [
    () => io.disconnect(),
    () => removeEventListener("resize", onResize),
    () => host.removeEventListener("pointermove", onMove),
    () => host.removeEventListener("pointerleave", onLeave),
  ];
});

onBeforeUnmount(() => {
  cancelAnimationFrame(raf);
  cleanup.forEach((fn) => fn());
});
</script>

<template>
  <div class="absolute inset-0" aria-hidden="true">
    <div class="aurora"><i /><i /><i /></div>
    <div class="spot" />
    <canvas ref="canvas" class="absolute inset-0 size-full" />
  </div>
</template>
