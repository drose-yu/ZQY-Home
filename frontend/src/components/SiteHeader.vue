<script setup>
import { nextTick, ref, onMounted, onUnmounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BrandLogo from './BrandLogo.vue'
import { company, nav } from '../data/site'

const route = useRoute()
const router = useRouter()
const open = ref(false)
const scrolled = ref(false)
const hidden = ref(false)
const progress = ref(0)
const indicator = ref({ left: 0, width: 0, visible: false })
const overHero = ref(route.path === '/')
const navLocked = ref(false)
let lastY = 0

const isNavActive = (to) =>
  to === '/' ? route.path === '/' : route.path === to || route.path.startsWith(`${to}/`)

const updateHeroState = () => {
  if (route.path !== '/') {
    overHero.value = false
    return
  }
  const hero = document.querySelector('.hero')
  overHero.value = hero ? hero.getBoundingClientRect().bottom > 96 : false
}

const moveIndicator = (event) => {
  const el = event.currentTarget
  indicator.value = {
    left: el.offsetLeft - 12,
    width: el.offsetWidth + 24,
    visible: true,
  }
}

const hideIndicator = () => {
  indicator.value.visible = false
  navLocked.value = false
}

const chooseNavItem = () => {
  navLocked.value = true
  closeNavDropdown()
}

const closeNavDropdown = () => {
  const active = document.activeElement
  if (active && active.closest('.site-header .nav')) active.blur()
}

const onScroll = () => {
  const y = window.scrollY
  scrolled.value = y > 40
  updateHeroState()
  if (y > 40) closeNavDropdown()

  const max = document.documentElement.scrollHeight - window.innerHeight
  progress.value = max > 0 ? Math.min(1, y / max) : 0

  if (!open.value) {
    if (y > lastY + 4 && y > 280) hidden.value = true
    else if (y < lastY - 4 || y <= 280) hidden.value = false
  }

  lastY = y
}

watch(
  () => route.fullPath,
  () => {
    open.value = false
    indicator.value.visible = false
    scrolled.value = window.scrollY > 40
    navLocked.value = true
    closeNavDropdown()
    nextTick(updateHeroState)
  },
)

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', updateHeroState, { passive: true })
  router.isReady().then(() => nextTick(updateHeroState))
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', updateHeroState)
})
</script>

<template>
  <div class="utility-bar" :class="{ 'is-over-hero': overHero }">
    <div class="container utility-inner">
      <p class="utility-tagline">智能视觉 · 巡检机器人 · 企业级 AI · 全栈工程</p>
    </div>
  </div>

  <header
    class="site-header"
    :class="{ 'is-scrolled': scrolled, 'is-hidden': hidden, 'is-over-hero': overHero }"
    :style="{ '--scroll-progress': progress.toFixed(4) }"
  >
    <div class="container header-inner">
      <RouterLink to="/" class="brand" aria-label="杭州知其云信息技术有限公司首页">
        <span class="brand-mark"><BrandLogo :size="30" /></span>
        <span class="brand-text">
          <strong>杭州知其云信息技术有限公司</strong>
          <small class="brand-en">{{ company.enName }}</small>
        </span>
      </RouterLink>

      <nav class="nav" :class="{ 'is-open': open }" @mouseleave="hideIndicator">
        <span
          class="nav-indicator"
          :class="{ 'is-visible': indicator.visible }"
          :style="{ left: `${indicator.left}px`, width: `${indicator.width}px` }"
          aria-hidden="true"
        ></span>
        <div
          v-for="item in nav"
          :key="item.to"
          class="nav-item"
          :class="{ 'has-children': item.children, 'is-locked': item.children && navLocked }"
          @mouseenter="moveIndicator"
          @focusin="moveIndicator"
        >
          <RouterLink :to="item.to" class="nav-link" :class="{ 'router-link-active': isNavActive(item.to) }">
            {{ item.label }}
          </RouterLink>
          <div v-if="item.children" class="nav-dropdown">
            <RouterLink
              v-for="child in item.children"
              :key="child.to"
              :to="child.to"
              class="nav-dropdown-link"
              @click="chooseNavItem"
            >
              {{ child.label }}
            </RouterLink>
          </div>
        </div>
      </nav>

      <button
        class="nav-toggle"
        type="button"
        :aria-expanded="open"
        aria-label="切换导航"
        @click="open = !open"
      >
        <span></span>
        <span></span>
      </button>
    </div>
  </header>
</template>
