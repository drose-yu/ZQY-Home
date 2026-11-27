<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import SectionHeading from '../components/SectionHeading.vue'
import BrandLogo from '../components/BrandLogo.vue'
import { businesses, industries, capabilities, cases } from '../data/site'

const total = businesses.length
const loopItems = [...businesses, ...businesses, ...businesses]

const viewportEl = ref(null)
const trackEl = ref(null)
const position = ref(total)
const dragging = ref(false)
const activeReal = computed(() => ((position.value % total) + total) % total)

let step = 0
let offset = 0
let animating = false
let dragStartX = 0
let dragStartTranslate = 0
let moved = false
let autoplayTimer = 0
let settleTimer = 0

const paint = (animate) => {
  const track = trackEl.value
  if (!track) return
  track.style.transition = animate ? 'transform 1s cubic-bezier(0.42, 0.02, 0.3, 1)' : 'none'
  track.style.transform = `translate3d(${offset - position.value * step}px, 0, 0)`
}

const measure = () => {
  const view = viewportEl.value
  const track = trackEl.value
  const card = track?.firstElementChild
  if (!view || !track || !card) return
  const gap = parseFloat(getComputedStyle(track).columnGap) || 0
  const cardWidth = card.getBoundingClientRect().width
  offset = Math.max(0, (view.clientWidth - cardWidth) / 2)
  step = cardWidth + gap
  paint(false)
}

const stopAutoplay = () => window.clearInterval(autoplayTimer)

const restartAutoplay = () => {
  stopAutoplay()
  autoplayTimer = window.setInterval(() => {
    if (!dragging.value && !animating) next()
  }, 5000)
}

const settle = () => {
  window.clearTimeout(settleTimer)
  if (position.value >= total * 2) position.value -= total
  else if (position.value < total) position.value += total
  else {
    animating = false
    return
  }
  paint(false)
  animating = false
}

const begin = () => {
  animating = true
  paint(true)
  window.clearTimeout(settleTimer)
  settleTimer = window.setTimeout(() => {
    if (animating) settle()
  }, 1200)
}

const next = () => {
  if (dragging.value || animating) return
  position.value += 1
  begin()
  restartAutoplay()
}

const prev = () => {
  if (dragging.value || animating) return
  if (position.value === total) {
    position.value = total * 2
    paint(false)
    void trackEl.value?.offsetWidth
  }
  position.value -= 1
  begin()
  restartAutoplay()
}

const goTo = (index) => {
  if (dragging.value || animating) return
  const delta = (index - activeReal.value + total) % total
  if (!delta) return
  position.value += delta
  begin()
  restartAutoplay()
}

const onTransitionEnd = (event) => {
  if (event.target !== trackEl.value || event.propertyName !== 'transform') return
  if (!animating) return
  settle()
}

const onPointerMove = (event) => {
  if (!dragging.value) return
  const dx = event.clientX - dragStartX
  if (Math.abs(dx) > 6) moved = true
  trackEl.value.style.transform = `translate3d(${dragStartTranslate + dx}px, 0, 0)`
}

const detachDrag = () => {
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointercancel', onPointerCancel)
}

const onPointerCancel = () => {
  if (!dragging.value) return
  dragging.value = false
  detachDrag()
  paint(true)
  restartAutoplay()
}

const onPointerUp = (event) => {
  if (!dragging.value) return
  dragging.value = false
  detachDrag()
  const dx = (event.clientX ?? dragStartX) - dragStartX
  if (dx <= -step * 0.18) {
    position.value += 1
    begin()
  } else if (dx >= step * 0.18) {
    if (position.value === total) {
      position.value = total * 2
      paint(false)
      void trackEl.value?.offsetWidth
    }
    position.value -= 1
    begin()
  } else {
    paint(true)
  }
  restartAutoplay()
}

const onPointerDown = (event) => {
  if (event.button !== 0 || event.target.closest('button')) return
  if (dragging.value || animating) return
  dragging.value = true
  moved = false
  dragStartX = event.clientX
  dragStartTranslate = offset - position.value * step
  trackEl.value.style.transition = 'none'
  trackEl.value.style.transform = `translate3d(${dragStartTranslate}px, 0, 0)`
  stopAutoplay()
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
  window.addEventListener('pointercancel', onPointerCancel)
}

const onClickCapture = (event) => {
  if (!moved) return
  moved = false
  event.preventDefault()
  event.stopPropagation()
}

let frame = 0
let parallaxEls = []
let reduceMotion = false

const onResize = () => {
  measure()
  onScroll()
}

const applyParallax = () => {
  frame = 0
  const vh = window.innerHeight
  for (const el of parallaxEls) {
    const rect = el.getBoundingClientRect()
    if (rect.bottom < -160 || rect.top > vh + 160) continue
    const ratio = Math.max(-1, Math.min(1, (rect.top + rect.height / 2 - vh / 2) / vh))
    el.style.setProperty('--par', `${(ratio * 16).toFixed(1)}px`)
  }
}

const onScroll = () => {
  if (!frame) frame = requestAnimationFrame(applyParallax)
}

onMounted(() => {
  measure()
  restartAutoplay()
  window.addEventListener('resize', onResize)
  reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduceMotion) return
  parallaxEls = [...document.querySelectorAll('[data-parallax]')]
  applyParallax()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  stopAutoplay()
  window.clearTimeout(settleTimer)
  detachDrag()
  if (frame) cancelAnimationFrame(frame)
  window.removeEventListener('resize', onResize)
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <section class="hero">
    <div class="container hero-inner">
      <div class="hero-copy">
        <h1>让现场<br /><em>自己会判断</em></h1>
        <p class="hero-lead">
          智能视觉与安防巡检、移动机器人与载体集成、企业级 AI 与智能体、全栈软件与系统工程；
          从算法到现场，我们交付一套能真正跑起来的系统
        </p>
        <div class="hero-actions">
          <RouterLink to="/solutions" class="btn btn-primary">产品与方案</RouterLink>
          <RouterLink to="/contact" class="btn btn-ghost">预约沟通</RouterLink>
        </div>
        <p class="hero-points">
          <span>边缘部署</span>
          <span>私有化交付</span>
          <span>软硬一体</span>
        </p>
      </div>
    </div>
  </section>

  <section class="section biz-section">
    <div class="biz-deco" data-parallax aria-hidden="true"><BrandLogo :size="520" /></div>
    <div class="container">
      <SectionHeading
        eyebrow="主营业务"
        title="四条业务线，围绕同一个现场"
        desc="不是四个互不相干的品类，而是一套从感知、执行到软件平台的完整能力"
      />
    </div>

    <div class="biz-showcase" v-reveal>
      <div class="biz-swiper__pagination" aria-label="业务切换">
        <button
          v-for="(b, i) in businesses"
          :key="b.id"
          type="button"
          class="biz-swiper__dot"
          :class="{ 'is-active': i === activeReal }"
          :aria-pressed="String(i === activeReal)"
          @click="goTo(i)"
        >
          {{ b.short }}
        </button>
      </div>

      <div
        ref="viewportEl"
        class="biz-swiper"
        :class="{ 'is-dragging': dragging }"
        @pointerdown="onPointerDown"
        @click.capture="onClickCapture"
      >
        <div ref="trackEl" class="biz-track" @transitionend="onTransitionEnd">
          <RouterLink
            v-for="(b, i) in loopItems"
            :key="`${b.id}-${i}`"
            :to="`/solutions/${b.id}`"
            class="biz-slide"
            :class="{ 'is-active': i % total === activeReal }"
            draggable="false"
          >
            <span class="biz-slide__media" aria-hidden="true">
              <img :src="b.cover" alt="" loading="lazy" draggable="false" />
            </span>
            <span class="biz-slide__veil" aria-hidden="true"></span>
            <span class="biz-slide__index" aria-hidden="true">{{ b.index }}</span>
            <span class="biz-slide__code" aria-hidden="true">{{ b.code }}</span>
            <div class="biz-slide__body">
              <span class="biz-slide__tag">{{ b.items.join(' / ') }}</span>
              <h3 class="biz-slide__title">{{ b.title }}</h3>
              <span class="biz-slide__en">{{ b.en }}</span>
              <span class="biz-slide__more">了解详情 <span class="biz-slide__arrow" aria-hidden="true">→</span></span>
            </div>
          </RouterLink>
        </div>

        <button class="biz-swiper__nav biz-swiper__prev" type="button" aria-label="上一项业务" @click="prev">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button class="biz-swiper__nav biz-swiper__next" type="button" aria-label="下一项业务" @click="next">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  </section>

  <section class="section section-soft">
    <div class="container">
      <SectionHeading eyebrow="行业场景" title="从单一工位，到整个园区" />
      <div class="industry-grid">
        <RouterLink
          v-for="(item, i) in industries"
          :key="item.name"
          v-reveal
          :to="`/cases#${item.caseId}`"
          class="industry"
        >
          <figure class="industry__photo">
            <img :src="item.image" alt="" loading="lazy" />
            <span class="industry-index">{{ String(i + 1).padStart(2, '0') }}</span>
          </figure>
          <div class="industry__body">
            <h3>{{ item.name }}</h3>
            <p>{{ item.desc }}</p>
            <span class="industry__more">了解详情 <span class="industry__arrow" aria-hidden="true">→</span></span>
          </div>
        </RouterLink>
      </div>
    </div>
  </section>

  <section class="section why-section">
    <div class="container why-grid">
      <SectionHeading
        eyebrow="为什么选择我们"
        title="不只给算法，交付完整系统"
        desc="现场要的不是一个模型文件，而是一套能长期运行、有人维护的解决方案"
      />
      <ol class="why-list">
        <li v-for="(item, i) in capabilities" :key="item.title" v-reveal>
          <span>{{ String(i + 1).padStart(2, '0') }}</span>
          <div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>

  <section class="section section-soft">
    <div class="container">
      <div class="section-row">
        <SectionHeading eyebrow="场景示例" title="先看几个真实会遇到的问题" />
        <RouterLink to="/cases" class="text-link">全部场景 →</RouterLink>
      </div>
      <div class="case-grid">
        <RouterLink
          v-for="c in cases"
          :key="c.title"
          v-reveal
          :to="`/cases/${c.id}`"
          class="case-card"
        >
          <figure class="case-card__photo">
            <img :src="c.image" :alt="c.imageAlt" loading="lazy" />
          </figure>
          <div class="case-card__body">
            <span class="case-tag">{{ c.tag }}</span>
            <h3>{{ c.title }}</h3>
            <p>{{ c.scene }}</p>
            <span class="case-card__more">查看场景 <span class="case-card__arrow" aria-hidden="true">→</span></span>
          </div>
        </RouterLink>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="cta-band">
        <div>
          <h2>从一次现场问题开始</h2>
          <p>告诉我们你的场景与约束，我们先给方案，再谈产品</p>
        </div>
        <RouterLink to="/contact" class="btn btn-primary">联系我们</RouterLink>
      </div>
    </div>
  </section>
</template>
