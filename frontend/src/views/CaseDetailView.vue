<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import SectionHeading from '../components/SectionHeading.vue'
import { businesses, cases, processSteps } from '../data/site'

const route = useRoute()

const item = computed(() => cases.find((c) => c.id === route.params.id))
const index = computed(() => {
  const i = cases.findIndex((c) => c.id === route.params.id)
  return String(i + 1).padStart(2, '0')
})

const lines = computed(() =>
  (item.value?.lines || [])
    .map((id) => businesses.find((b) => b.id === id))
    .filter(Boolean),
)

const breakdown = computed(() =>
  item.value?.breakdown || [
    { label: '现场问题', text: item.value?.scene },
    { label: '我们的做法', text: item.value?.approach },
    { label: '带来的变化', text: item.value?.value },
  ].filter((row) => row.text),
)

const zoom = ref(null)
let previousOverflow = ''

function openZoom(shot) {
  zoom.value = shot
  previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
}

function closeZoom() {
  zoom.value = null
  document.body.style.overflow = previousOverflow
}

function onKeydown(event) {
  if (event.key === 'Escape' && zoom.value) closeZoom()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = previousOverflow
})
</script>

<template>
  <template v-if="item">
    <section
      class="page-hero page-hero--cases"
      :style="{ '--page-hero-bg': `url('${item.hero}')` }"
    >
      <div class="container">
        <p class="eyebrow">场景 {{ index }} · {{ item.tag }}</p>
        <h1>{{ item.title }}</h1>
        <p class="page-lead">{{ item.scene }}</p>
        <div class="biz-detail-actions">
          <RouterLink to="/contact" class="btn btn-primary">聊聊这个场景</RouterLink>
          <RouterLink to="/cases" class="btn btn-ghost">返回场景示例</RouterLink>
        </div>
      </div>
    </section>

    <div class="container biz-detail">
      <section class="biz-detail-intro">
        <figure v-reveal class="biz-detail-photo">
          <button
            type="button"
            class="case-shot case-shot--fill"
            @click="openZoom({ src: item.image, alt: item.imageAlt, caption: item.title })"
          >
            <img :src="item.image" :alt="item.imageAlt" loading="lazy" />
          </button>
        </figure>
        <div class="biz-detail-copy">
          <p class="eyebrow">场景概述</p>
          <h2>{{ item.title }}</h2>
          <p>{{ item.description }}</p>
          <p class="biz-detail-en">{{ item.tag }} · Scenario</p>
          <div class="case-lines">
            <span class="case-lines__label">相关业务</span>
            <RouterLink
              v-for="line in lines"
              :key="line.id"
              :to="`/solutions/${line.id}`"
              class="case-line"
            >
              {{ line.title }}
            </RouterLink>
          </div>
        </div>
      </section>

      <section v-if="item.gallery" class="case-gallery-section">
        <SectionHeading eyebrow="现场照片" :title="item.galleryTitle || '现场与设备细节'" />
        <div class="case-gallery">
          <figure v-for="shot in item.gallery" :key="shot.src" v-reveal>
            <button
              type="button"
              class="case-shot case-shot--fill"
              @click="openZoom({ src: shot.src, alt: shot.label, caption: shot.label })"
            >
              <img :src="shot.src" :alt="shot.label" loading="lazy" />
            </button>
            <figcaption>{{ shot.label }}</figcaption>
          </figure>
        </div>
        <p class="case-gallery__note">照片为场景示意，不是项目实拍；点击图片可放大查看</p>
      </section>

      <section v-if="item.detections" class="case-detect-section">
        <SectionHeading eyebrow="检测内容" title="我们看什么、怎么标" />
        <div
          v-for="group in item.detections"
          :key="group.key"
          class="case-detect-group"
        >
          <div class="case-detect-group__head">
            <h3>{{ group.title }}</h3>
            <p>{{ group.desc }}</p>
          </div>
          <div class="case-detect-grid" :class="{ 'case-detect-grid--2': group.cols === 2 }">
            <figure
              v-for="shot in group.items"
              :key="shot.src"
              v-reveal
              :class="{ 'is-wide': shot.wide }"
            >
              <button
                type="button"
                class="case-shot"
                @click="openZoom({
                  src: shot.src,
                  alt: `${group.title}：${shot.label}`,
                  caption: `${shot.label} · ${shot.caption}`,
                })"
              >
                <img :src="shot.src" :alt="`${group.title}：${shot.label}`" loading="lazy" />
              </button>
              <figcaption>
                <strong>{{ shot.label }}</strong>
                <span>{{ shot.caption }}</span>
              </figcaption>
            </figure>
          </div>
        </div>
        <p class="case-gallery__note">
          标注为示意：彩色框线表示检测区域或缺陷位置，实际点位以现场勘察为准；原图为场景示意，不是项目实拍；点击图片可放大
        </p>
      </section>

      <section class="biz-detail-caps">
        <SectionHeading eyebrow="场景拆解" title="按现场问题拆开看" />
        <ul class="cap-list">
          <li
            v-for="(row, i) in breakdown"
            :key="row.label"
            v-reveal
            class="cap-row cap-row--two"
          >
            <div class="cap-row__head">
              <span class="cap-index">{{ String(i + 1).padStart(2, '0') }}</span>
              <h3>{{ row.label }}</h3>
            </div>
            <div class="cap-row__body">
              <p class="cap-row__desc">{{ row.text }}</p>
              <ul v-if="row.points?.length" class="cap-points cap-points--two">
                <li v-for="point in row.points" :key="point">{{ point }}</li>
              </ul>
            </div>
          </li>
        </ul>
      </section>

      <section class="biz-detail-flow">
        <SectionHeading eyebrow="合作流程" title="从现场确认到长期运行" />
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
            <h2>你的现场和这个场景相似？</h2>
            <p>说说现场条件与约束，我们先判断是否匹配，再给方案</p>
          </div>
          <RouterLink to="/contact" class="btn btn-primary">聊聊这个场景</RouterLink>
        </div>
      </section>
    </div>

    <Teleport to="body">
      <Transition name="zoom">
        <div
          v-if="zoom"
          class="zoom-layer"
          role="dialog"
          aria-modal="true"
          aria-label="图片预览"
          @click.self="closeZoom"
        >
          <button type="button" class="zoom-close" aria-label="关闭预览" @click="closeZoom">
            ×
          </button>
          <figure class="zoom-figure">
            <img :src="zoom.src" :alt="zoom.alt" />
            <figcaption v-if="zoom.caption">{{ zoom.caption }}</figcaption>
          </figure>
        </div>
      </Transition>
    </Teleport>
  </template>
</template>
