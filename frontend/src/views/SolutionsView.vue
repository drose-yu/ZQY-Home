<script setup>
import BusinessIcon from '../components/BusinessIcon.vue'
import { businesses } from '../data/site'
</script>

<template>
  <section class="page-hero page-hero--solutions">
    <div class="container">
      <p class="eyebrow">产品与方案</p>
      <h1>四条业务线，一套交付体系</h1>
      <p class="page-lead">
        从视觉算法、机器人本体到 AI 平台与业务软件，按现场需求组合，最终交付一个能运行、能维护的系统
      </p>
    </div>
  </section>

  <div class="container solutions">
    <section v-for="b in businesses" :id="b.id" :key="b.id" class="solution">
      <div class="solution-copy">
        <div class="solution-head">
          <span class="solution-icon"><BusinessIcon :name="b.icon" /></span>
          <span class="solution-index">业务 {{ b.index }}</span>
        </div>
        <h2>{{ b.title }}</h2>
        <p>{{ b.description }}</p>
        <ul class="solution-items">
          <li v-for="(item, i) in b.items" :key="item">
            <RouterLink :to="`/solutions/${b.id}#cap-${i + 1}`" class="solution-item">
              <span>{{ item }}</span>
              <span aria-hidden="true">→</span>
            </RouterLink>
          </li>
        </ul>
      </div>
      <div v-reveal class="solution-visual">
        <figure class="solution-photo">
          <img :src="b.image" :alt="b.imageAlt" loading="lazy" />
        </figure>
      </div>
    </section>
  </div>
</template>
