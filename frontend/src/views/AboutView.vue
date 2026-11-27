<script setup>
import SectionHeading from '../components/SectionHeading.vue'
import { company, processSteps } from '../data/site'
</script>

<template>
  <section class="page-hero page-hero--about">
    <div class="container">
      <p class="eyebrow">关于我们</p>
      <h1>把 AI 做到现场</h1>
      <p class="page-lead">
        我们相信，真正有价值的智能不是在演示视频里，而是在产线、机房、园区和高危区域里持续运行
      </p>
    </div>
  </section>

  <div class="container about">
    <section class="about-grid">
      <div>
        <h2>公司简介</h2>
        <p>
          杭州知其云信息技术有限公司是一家面向工业与公共场景的智能技术公司，业务覆盖智能视觉与安防巡检、
          移动机器人与载体集成、企业级 AI 与智能体、全栈软件与系统工程
        </p>
        <p>
          我们把算法、硬件与软件放在同一个交付视角下考虑：先看清现场约束，再做方案与试点，
          最后把系统部署到客户自己的网络和设备上，并持续跟进运行效果
        </p>
      </div>

      <dl class="fact-list">
        <div>
          <dt>公司全称</dt>
          <dd>{{ company.name }}</dd>
        </div>
        <div>
          <dt>英文名称</dt>
          <dd>{{ company.enName }}</dd>
        </div>
        <div>
          <dt>办公地址</dt>
          <dd>{{ company.address }}</dd>
        </div>
        <div>
          <dt>业务方向</dt>
          <dd>智能视觉 · 巡检机器人 · 企业级 AI · 全栈工程</dd>
        </div>
      </dl>
    </section>

    <section id="process" class="process">
      <SectionHeading eyebrow="合作流程" title="从需求到上线，四步走" />
      <ol class="process-list">
        <li v-for="(step, i) in processSteps" :key="step.title" v-reveal>
          <span>STEP {{ String(i + 1).padStart(2, '0') }}</span>
          <h3>{{ step.title }}</h3>
          <p>{{ step.desc }}</p>
        </li>
      </ol>
    </section>
  </div>
</template>
