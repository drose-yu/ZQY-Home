<script setup>
import { cases } from '../data/site'
</script>

<template>
  <section class="page-hero page-hero--cases">
    <div class="container">
      <p class="eyebrow">场景示例</p>
      <h1>先看问题，再看方案</h1>
      <p class="page-lead">
        每个场景都按“现场问题 → 我们的做法 → 带来的变化”来拆，方便判断是否与你的现场相似
      </p>
    </div>
  </section>

  <div class="container">
    <div class="case-list">
      <article
        v-for="c in cases"
        :id="c.id"
        :key="c.id"
        v-reveal
        class="case-item"
      >
        <figure class="case-photo">
          <img :src="c.image" :alt="c.imageAlt" loading="lazy" />
        </figure>
        <div class="case-copy">
          <header>
            <span class="case-tag">{{ c.tag }}</span>
            <h2>{{ c.title }}</h2>
          </header>
          <dl>
            <div>
              <dt>现场问题</dt>
              <dd>{{ c.scene }}</dd>
            </div>
            <div>
              <dt>我们的做法</dt>
              <dd>{{ c.approach }}</dd>
            </div>
            <div>
              <dt>带来的变化</dt>
              <dd>{{ c.value }}</dd>
            </div>
          </dl>
          <RouterLink :to="`/cases/${c.id}`" class="case-more">
            场景详情 <span class="case-more__arrow" aria-hidden="true">→</span>
          </RouterLink>
        </div>
      </article>
    </div>
  </div>
</template>
