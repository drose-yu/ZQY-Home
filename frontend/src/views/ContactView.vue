<script setup>
import { reactive, ref } from 'vue'
import { company } from '../data/site'

const form = reactive({
  name: '',
  phone: '',
  company: '',
  message: '',
  website: '',
})

const state = ref('idle')
const error = ref('')

const PHONE_RE = /^[\d+\-\s()]{6,20}$/

async function submit() {
  error.value = ''
  const name = form.name.trim()
  const phone = form.phone.trim()

  if (!name) {
    error.value = '请填写姓名'
    return
  }
  if (!phone) {
    error.value = '请填写联系电话'
    return
  }
  if (!PHONE_RE.test(phone)) {
    error.value = '联系电话格式不正确，请填写手机或座机号码'
    return
  }

  state.value = 'sending'
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 15000)

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        name,
        phone,
        company: form.company.trim(),
        message: form.message.trim(),
        website: form.website,
      }),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok || !data.ok) throw new Error(data.error || '提交失败，请稍后重试')
    state.value = 'done'
  } catch (err) {
    if (err.name === 'AbortError') {
      error.value = '请求超时，请稍后重试'
    } else if (err instanceof TypeError) {
      error.value = '网络异常，请检查网络后重试'
    } else {
      error.value = err.message || '提交失败，请稍后重试'
    }
    state.value = 'idle'
  } finally {
    clearTimeout(timer)
  }
}

function reset() {
  form.name = ''
  form.phone = ''
  form.company = ''
  form.message = ''
  form.website = ''
  error.value = ''
  state.value = 'idle'
}
</script>

<template>
  <section class="page-hero page-hero--contact">
    <div class="container">
      <p class="eyebrow">联系我们</p>
      <h1>说说你的现场</h1>
      <p class="page-lead">
        留下联系方式与大致需求，我们会先确认场景是否匹配，再约时间细聊
      </p>
    </div>
  </section>

  <div class="container contact-wrap">
    <div class="contact-card">
      <div v-if="state === 'done'" class="form-success">
        <h3>已收到，谢谢</h3>
        <p>我们会尽快与你联系</p>
        <button class="btn btn-ghost" type="button" @click="reset">再提交一条</button>
      </div>

      <form v-else @submit.prevent="submit">
        <div class="field-row">
          <div class="field">
            <label for="name">姓名 *</label>
            <input
              id="name"
              v-model="form.name"
              type="text"
              maxlength="40"
              placeholder="怎么称呼你"
              autocomplete="name"
              required
            />
          </div>
          <div class="field">
            <label for="phone">联系电话 *</label>
            <input
              id="phone"
              v-model="form.phone"
              type="tel"
              maxlength="20"
              placeholder="手机或座机"
              autocomplete="tel"
              inputmode="tel"
              required
            />
          </div>
        </div>

        <div class="field">
          <label for="company">公司 / 单位</label>
          <input
            id="company"
            v-model="form.company"
            type="text"
            maxlength="80"
            placeholder="选填"
            autocomplete="organization"
          />
        </div>

        <div class="field">
          <label for="message">需求描述</label>
          <textarea
            id="message"
            v-model="form.message"
            maxlength="2000"
            placeholder="例如：变电站巡检、产线外观质检、园区合规监测……"
          ></textarea>
        </div>

        <div class="hp-field" aria-hidden="true">
          <label for="website">网站</label>
          <input id="website" v-model="form.website" type="text" tabindex="-1" autocomplete="off" />
        </div>

        <p v-if="error" class="form-error" role="alert">{{ error }}</p>

        <button class="btn btn-primary submit-btn" type="submit" :disabled="state === 'sending'">
          {{ state === 'sending' ? '提交中…' : '提交需求' }}
        </button>
        <p class="form-note">信息只用于本次沟通，我们不会对外公开</p>
      </form>
    </div>

    <aside class="info-card">
      <h3>联系方式</h3>
      <dl class="info-list">
        <div>
          <dt>公司</dt>
          <dd>{{ company.name }}</dd>
        </div>
        <div>
          <dt>地址</dt>
          <dd>{{ company.address }}</dd>
        </div>
        <div>
          <dt>电话</dt>
          <dd>{{ company.phone }}</dd>
        </div>
        <div>
          <dt>邮箱</dt>
          <dd>{{ company.email }}</dd>
        </div>
      </dl>
    </aside>
  </div>
</template>
