<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import SectionHeading from '../components/SectionHeading.vue'
import { businesses, processSteps } from '../data/site'

const route = useRoute()
const business = computed(() => businesses.find((b) => b.id === route.params.slug))
</script>

<template>
  <template v-if="business">
    <section class="page-hero page-hero--solutions">
      <div class="container">
        <p class="eyebrow">业务 {{ business.index }} · {{ business.short }}</p>
        <h1>{{ business.title }}</h1>
        <p class="page-lead">{{ business.summary }}</p>
        <div class="biz-detail-actions">
          <RouterLink to="/contact" class="btn btn-primary">联系我们</RouterLink>
          <RouterLink to="/solutions" class="btn btn-ghost">返回产品与方案</RouterLink>
        </div>
      </div>
    </section>

    <div class="container biz-detail">
      <section class="biz-detail-intro">
        <figure v-reveal class="biz-detail-photo">
          <img :src="business.image" :alt="business.imageAlt" loading="lazy" />
        </figure>
        <div class="biz-detail-copy">
          <p class="eyebrow">业务概述</p>
          <h2>{{ business.title }}</h2>
          <p>{{ business.description }}</p>
          <p class="biz-detail-en">{{ business.en }}</p>
        </div>
      </section>

      <section class="biz-detail-caps">
        <SectionHeading eyebrow="能力清单" title="这条业务线能交付什么" />
        <ul class="cap-list">
          <li
            v-for="(cap, i) in business.capabilities"
            :id="`cap-${i + 1}`"
            :key="cap.title"
            v-reveal
            class="cap-row"
          >
            <div class="cap-row__head">
              <span class="cap-index">{{ String(i + 1).padStart(2, '0') }}</span>
              <h3>{{ cap.title }}</h3>
            </div>
            <p class="cap-row__desc">{{ cap.desc }}</p>
            <ul class="cap-points">
              <li v-for="point in cap.points" :key="point">{{ point }}</li>
            </ul>
          </li>
        </ul>
      </section>

      <section class="biz-detail-flow">
        <SectionHeading eyebrow="合作流程" title="从需求到上线，四步走" />
        <ol class="process-list">
          <li v-for="(step, i) in processSteps" :key="step.title" v-reveal>
            <span>STEP {{ String(i + 1).padStart(2, '0') }}</span>
            <h3>{{ step.title }}</h3>
            <p>{{ step.desc }}</p>
          </li>
        </ol>
      </section>

      <section class="biz-detail-cta">
        <div class="cta-band">
          <div>
            <h2>想把这个能力放到你的现场？</h2>
            <p>告诉我们场景与约束，我们先给方案，再谈产品</p>
          </div>
          <RouterLink to="/contact" class="btn btn-primary">预约沟通</RouterLink>
        </div>
      </section>
    </div>
  </template>
</template>
