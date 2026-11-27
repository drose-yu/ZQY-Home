<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const visible = ref(false)
const progress = ref(0)
const reduce = ref(false)
const C = 2 * Math.PI * 21

let onScroll = null

onMounted(() => {
  reduce.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    progress.value = max > 0 ? Math.min(1, window.scrollY / max) : 0
    visible.value = window.scrollY > 640
  }

  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  if (onScroll) window.removeEventListener('scroll', onScroll)
})

const toTop = () => {
  window.scrollTo({ top: 0, behavior: reduce.value ? 'auto' : 'smooth' })
}
</script>

<template>
  <button
    class="to-top"
    :class="{ 'is-visible': visible }"
    type="button"
    aria-label="回到顶部"
    :tabindex="visible ? 0 : -1"
    @click="toTop"
  >
    <svg class="to-top__ring" viewBox="0 0 48 48" aria-hidden="true">
      <circle class="to-top__track" cx="24" cy="24" r="21" />
      <circle
        class="to-top__bar"
        cx="24"
        cy="24"
        r="21"
        :style="{ strokeDasharray: C, strokeDashoffset: C - C * progress }"
      />
    </svg>
    <svg class="to-top__arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </button>
</template>
