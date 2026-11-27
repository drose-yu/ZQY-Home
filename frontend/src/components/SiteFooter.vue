<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import BrandLogo from './BrandLogo.vue'
import { businesses, company } from '../data/site'

const year = new Date().getFullYear()
const time = ref('')
let timer = 0

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Shanghai',
  hour12: false,
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
})

const tick = () => {
  time.value = clock.format(new Date())
}

onMounted(() => {
  tick()
  timer = window.setInterval(tick, 1000)
})

onBeforeUnmount(() => {
  window.clearInterval(timer)
})
</script>

<template>
  <footer class="site-footer">
    <div class="footer-mark" aria-hidden="true"><BrandLogo :size="560" /></div>

    <div class="container footer-grid">
      <div class="footer-brand">
        <RouterLink to="/" class="footer-logo">
          <BrandLogo :size="34" />
          <span>
            <strong>{{ company.name }}</strong>
            <small>{{ company.enName }}</small>
          </span>
        </RouterLink>

        <p class="footer-tagline">把 AI 做到现场，让系统长期运行</p>

        <dl class="footer-contact">
          <div>
            <dt>地址</dt>
            <dd>{{ company.address }}</dd>
          </div>
          <div>
            <dt>邮箱</dt>
            <dd>{{ company.email }}</dd>
          </div>
        </dl>

        <div class="footer-status">
          <span class="live-dot" aria-hidden="true"></span>
          <div class="footer-status__text">
            <strong>杭州 <time>{{ time }}</time></strong>
            <small>GMT+8 · 系统待命</small>
          </div>
          <span class="live-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        </div>
      </div>

      <nav class="footer-col" aria-label="业务方向">
        <h4>业务方向</h4>
        <RouterLink v-for="b in businesses" :key="b.id" :to="`/solutions/${b.id}`">
          {{ b.title }}
        </RouterLink>
      </nav>

      <nav class="footer-col" aria-label="快速导航">
        <h4>快速导航</h4>
        <RouterLink to="/">首页</RouterLink>
        <RouterLink to="/solutions">产品与方案</RouterLink>
        <RouterLink to="/cases">场景示例</RouterLink>
        <RouterLink to="/about">关于我们</RouterLink>
        <RouterLink to="/contact">联系我们</RouterLink>
      </nav>

      <div class="footer-col footer-col--cta">
        <h4>开始合作</h4>
        <p>告诉我们你的现场与约束，我们先给方案，再谈产品</p>
        <RouterLink to="/contact" class="footer-cta">
          预约沟通 <span class="footer-cta__arrow" aria-hidden="true">→</span>
        </RouterLink>
        <span class="footer-hours">工作日 9:00 – 18:00</span>
      </div>
    </div>

    <div class="container footer-bottom">
      <span>版权所有 © {{ year }} {{ company.name }}</span>
      <span class="footer-bottom__meta">
        <span>浙ICP备XXXXXXXX号（备案号待补）</span>
        <RouterLink to="/">网站地图</RouterLink>
      </span>
    </div>

    <div class="footer-waves" aria-hidden="true">
      <svg viewBox="0 0 1440 220" preserveAspectRatio="none" focusable="false">
        <path class="footer-wave footer-wave--1" d="M-40 132C180 92 360 176 660 136S1080 86 1480 128" />
        <path class="footer-wave footer-wave--2" d="M-40 158C200 120 430 190 740 154S1140 108 1480 150" />
        <path class="footer-wave footer-wave--3" d="M-40 184C240 150 520 208 830 176S1180 132 1480 172" />
      </svg>
    </div>
  </footer>
</template>
