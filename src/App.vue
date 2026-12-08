<script setup lang="ts">
import { onMounted, ref } from "vue";
import { jobs, profile, projects, skills, strengths } from "./data/profile";
import ArchExplorer from "./components/ArchExplorer.vue";
import ProjectCard from "./components/ProjectCard.vue";
import TimelineItem from "./components/TimelineItem.vue";
import HeroBackground from "./components/HeroBackground.vue";
import RoleRotator from "./components/RoleRotator.vue";

const dark = ref(false);

function apply() {
  document.documentElement.classList.toggle("dark", dark.value);
  try {
    localStorage.setItem("theme", dark.value ? "dark" : "light");
  } catch {
    /* storage unavailable */
  }
}
function toggleTheme() {
  dark.value = !dark.value;
  apply();
}

onMounted(() => {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem("theme");
  } catch {
    /* storage unavailable */
  }
  dark.value = saved === "dark";
  document.documentElement.classList.toggle("dark", dark.value);
});

const nav = [
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];
const title = "font-display text-3xl font-extrabold tracking-tight md:text-4xl";

const btn =
  "inline-block rounded-md border-[1.5px] border-brand-light px-5 py-3 font-semibold no-underline transition duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] hover:-translate-y-1 hover:shadow-lg hover:brightness-110";
</script>

<template>
  <div
    class="min-h-screen bg-white font-sans text-[1.0625rem] leading-relaxed text-[#14162f] dark:bg-[#0a0d1f] dark:text-slate-100"
  >
    <a href="#projects" class="scroll-cue" aria-label="Scroll to projects"
      ><span
    /></a>
    <header
      class="hero-zone relative overflow-hidden bg-[#0b0f24] text-slate-100 bg-[linear-gradient(rgba(255,255,255,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.045)_1px,transparent_1px)] bg-[size:44px_44px]"
    >
      <HeroBackground />
      <div class="relative mx-auto max-w-6xl px-6">
        <nav class="flex items-center gap-6 py-5" aria-label="Main">
          <a href="#top" class="font-display mr-auto font-bold">{{
            profile.name
          }}</a>
          <a
            v-for="[label, href] in nav"
            :key="href"
            :href="href"
            class="hidden text-sm text-slate-300 hover:text-white sm:block"
            >{{ label }}</a
          >

          <button
            type="button"
            class="theme-toggle"
            role="switch"
            :aria-checked="dark"
            aria-label="Dark mode"
            @click="toggleTheme"
          >
            <span class="knob">
              <svg
                class="sun"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path
                  d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
                />
              </svg>
              <svg
                class="moon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
            </span>
          </button>
        </nav>
        <div
          id="top"
          class="grid items-center gap-12 pt-8 pb-14 md:grid-cols-[1.15fr_.85fr] md:pt-14 md:pb-20"
        >
          <div>
            <!-- <h1
              class="shine font-display text-[clamp(2.6rem,7.5vw,4.8rem)] leading-none font-extrabold tracking-tighter"
            >
              {{ profile.name }}
            </h1> -->
            <h1
              class="font-display text-[clamp(2.6rem,7.5vw,4.8rem)] leading-none font-extrabold tracking-tighter"
              :aria-label="profile.name"
            >
              <span
                v-for="(ch, i) in profile.name.split('')"
                :key="i"
                class="letter"
                :style="{ animationDelay: `${0.15 + i * 0.045}s` }"
                aria-hidden="true"
                >{{ ch === " " ? "\u00A0" : ch }}</span
              >
            </h1>
            <!-- <p
              class="font-display my-4 text-[clamp(1.15rem,2.6vw,1.5rem)] font-medium text-brand-light"
            >
              {{ profile.headline }}
            </p> -->
            <p
              class="font-display my-4 text-[clamp(1.15rem,2.6vw,1.5rem)] font-medium text-brand-light"
            >
              <RoleRotator :items="profile.roles" />
            </p>
            <p class="mb-8 max-w-lg text-slate-300">{{ profile.intro }}</p>
            <div class="flex flex-wrap gap-3">
              <a
                href="#projects"
                :class="[btn, 'bg-brand-light text-[#0b0f24]']"
                >See my projects</a
              >
              <a :href="`mailto:${profile.email}`" :class="btn">Email me</a>
            </div>
            <ul
              class="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-[.95rem] text-slate-400"
            >
              <li v-for="f in profile.facts" :key="f">{{ f }}</li>
            </ul>
          </div>
          <ArchExplorer />
        </div>
      </div>
    </header>

    <main>
      <section class="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <h2 v-reveal :class="title">What I bring</h2>
        <p class="mt-1 mb-10 max-w-xl text-slate-600 dark:text-slate-400">
          Frontend work backed by an understanding of the whole system.
        </p>
        <div class="grid gap-8 md:grid-cols-3">
          <div v-for="s in strengths" v-reveal :key="s.title">
            <h3
              class="font-display mb-2 border-t-[3px] border-brand pt-3 text-lg font-bold dark:border-brand-light"
            >
              {{ s.title }}
            </h3>
            <p class="text-slate-600 dark:text-slate-400">{{ s.text }}</p>
          </div>
        </div>
      </section>

      <section
        id="projects"
        class="border-y border-[#dcdcef] bg-[#fafafe] py-16 md:py-20 dark:border-[#272d57] dark:bg-[#0e1233]"
      >
        <div class="mx-auto max-w-6xl space-y-6 px-6">
          <div>
            <h2 v-reveal :class="title">Projects</h2>
            <p class="mt-1 text-slate-600 dark:text-slate-400">
              A live healthcare platform, and the system I am building next.
            </p>
          </div>
          <ProjectCard v-for="p in projects" :key="p.name" :project="p" />
        </div>
      </section>

      <section id="experience" class="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <h2 v-reveal :class="title">Experience</h2>
        <p class="mt-1 mb-10 text-slate-600 dark:text-slate-400">
          From frontend engineering to running the systems underneath.
        </p>
        <div class="ml-1 border-l-2 border-[#dcdcef] dark:border-[#272d57]">
          <TimelineItem v-for="j in jobs" :key="j.role" :job="j" />
        </div>
      </section>

      <section
        id="skills"
        class="border-y border-[#dcdcef] bg-[#fafafe] py-16 md:py-20 dark:border-[#272d57] dark:bg-[#0e1233]"
      >
        <div class="mx-auto max-w-6xl px-6">
          <h2 v-reveal :class="title">Skills</h2>
          <p class="mt-1 mb-10 text-slate-600 dark:text-slate-400">
            The tools I use day to day.
          </p>
          <div class="grid gap-8 sm:grid-cols-2 sm:gap-x-12">
            <div v-for="(items, group) in skills" v-reveal :key="group">
              <h3 class="font-display font-bold">{{ group }}</h3>
              <ul class="mt-2 flex flex-wrap gap-1.5">
                <!-- <li
                  v-for="i in items"
                  :key="i"
                  class="rounded border border-[#dcdcef] bg-white px-2.5 py-0.5 text-sm dark:border-[#272d57] dark:bg-[#121734]"
                >
                  {{ i }}
                </li> -->
                <li
                  v-for="i in items"
                  :key="i"
                  class="chip rounded border border-[#dcdcef] bg-white px-2.5 py-0.5 text-sm dark:border-[#272d57] dark:bg-[#121734]"
                >
                  {{ i }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer
      id="contact"
      class="hero-zone relative overflow-hidden bg-[#0b0f24] px-6 py-20 text-center text-slate-100"
    >
      <HeroBackground />
      <div class="relative">
        <h2 :class="[title, 'text-white']">Let’s work together</h2>
        <p class="mx-auto my-3 mb-8 max-w-md text-slate-300">
          I’m open to frontend roles on healthcare and platform products. Send
          me a message and I’ll reply soon.
        </p>
        <div class="flex flex-wrap justify-center gap-3">
          <a
            :href="`mailto:${profile.email}`"
            :class="[btn, 'bg-brand-light text-[#0b0f24]']"
            >{{ profile.email }}</a
          >
          <a :href="`tel:${profile.phone.replace(/\s/g, '')}`" :class="btn">{{
            profile.phone
          }}</a>
        </div>
        <small class="mt-8 block text-slate-400"
          ><a :href="profile.gitlab" rel="noopener" class="text-brand-light"
            >gitlab.com/samnangakahead</a
          >
          · {{ profile.location }}</small
        >
      </div>
    </footer>
  </div>
</template>
