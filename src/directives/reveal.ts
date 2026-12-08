import type { Directive } from 'vue'

// Fades and slides an element in the first time it scrolls into view.
let io: IntersectionObserver | null = null

export const reveal: Directive<HTMLElement> = {
  mounted(el) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.classList.add('reveal')
    const index = Array.prototype.indexOf.call(el.parentElement?.children ?? [], el)
    el.style.transitionDelay = `${(index % 4) * 90}ms`
    io ??= new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          const t = e.target as HTMLElement
          t.classList.add('in')
          io?.unobserve(t)
          setTimeout(() => { t.style.transitionDelay = '' }, 1000)
        }),
      { threshold: 0.12 },
    )
    io.observe(el)
  },
}
