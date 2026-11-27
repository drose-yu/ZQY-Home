<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref } from 'vue'

const SIZE = 72
const GAP = 12
const PANEL_W = 400
const PANEL_H = 640
const PANEL_MIN_W = 320
const PANEL_MIN_H = 380
const PANEL_MAX_W = 900
const PANEL_MAX_H = 1100
const PANEL_GAP = 14
const HELLO_W = 268
const HELLO_TEXT = '嗨～欢迎来到知其云！我是小知，官网的大事小情我什么都知道，尽管问我呀！'
const SESSION_KEY = 'zhiqi-chat-session'
const THEME_KEY = 'zhiqi-chat-theme'

const makeSessionId = () =>
  crypto.randomUUID?.() || `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`

const sessionId = ref((() => {
  try {
    const saved = sessionStorage.getItem(SESSION_KEY)
    if (saved) return saved
  } catch {
    // sessionStorage 不可用时退化为内存会话
  }
  const id = makeSessionId()
  try {
    sessionStorage.setItem(SESSION_KEY, id)
  } catch {
    // 忽略存储失败
  }
  return id
})())

const theme = ref((() => {
  try {
    return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
})())

const btnEl = ref(null)
const listEl = ref(null)
const inputEl = ref(null)
const open = ref(false)
const helloOpen = ref(false)
const pos = reactive({ x: 0, y: 0 })
const view = reactive({ w: 0, h: 0 })
const draft = ref('')
const sending = ref(false)
const chatError = ref('')
const streamId = ref('')
const resizing = ref(false)
const size = reactive({ w: PANEL_W, h: PANEL_H })
const anchor = reactive({ left: 0, top: 0, right: false })

let headStart = null
let resizeStart = null
let msgSeq = 0
let helloDelay = 0
let helloTimer = 0
let activeController = null
let scrollFrame = 0
let skipAbortError = false

const suggestions = ['你们主要做哪些业务？', '变电站巡检怎么落地？', '能私有化部署吗？', '怎么预约沟通？']
const resizeCorners = [
  { key: 'tl', label: '左上角' },
  { key: 'tr', label: '右上角' },
  { key: 'bl', label: '左下角' },
  { key: 'br', label: '右下角' },
]

const messages = ref([])

const hasUserMessage = computed(() => messages.value.some((m) => m.role === 'user'))

const clamp = (v, min, max) => Math.min(Math.max(v, min), Math.max(min, max))

const place = (x, y) => {
  pos.x = clamp(x, GAP, view.w - SIZE - GAP)
  pos.y = clamp(y, GAP, view.h - SIZE - GAP)
}

const measure = () => {
  view.w = window.innerWidth
  view.h = window.innerHeight
}

const panelStyle = computed(() => {
  if (view.w < 640) {
    return {
      left: '10px',
      right: '10px',
      bottom: '10px',
      width: 'auto',
      height: `${Math.min(Math.round(view.h * 0.74), 560)}px`,
      transformOrigin: 'bottom center',
    }
  }
  return {
    left: `${anchor.left}px`,
    top: `${anchor.top}px`,
    width: `${size.w}px`,
    height: `${size.h}px`,
    transformOrigin: anchor.right ? 'bottom right' : 'bottom left',
  }
})

const layoutPanel = () => {
  const maxW = Math.min(PANEL_MAX_W, view.w - GAP * 2)
  const maxH = Math.min(PANEL_MAX_H, view.h - GAP * 2)
  size.w = clamp(size.w, PANEL_MIN_W, maxW)
  size.h = clamp(size.h, PANEL_MIN_H, maxH)
  const iconOnRight = pos.x + SIZE / 2 >= view.w / 2
  anchor.right = iconOnRight
  anchor.left = clamp(
    iconOnRight ? pos.x - size.w - PANEL_GAP : pos.x + SIZE + PANEL_GAP,
    GAP,
    view.w - size.w - GAP,
  )
  anchor.top = clamp(pos.y + SIZE - size.h, GAP, view.h - size.h - GAP)
}

const showTyping = computed(() => {
  if (!sending.value) return false
  if (!streamId.value) return true
  const active = messages.value.find((m) => m.id === streamId.value)
  return !active || !active.text
})

const helloAbove = computed(() => pos.y > 150)

const helloStyle = computed(() => {
  const above = helloAbove.value
  const left = clamp(pos.x + SIZE / 2 - HELLO_W / 2, GAP, view.w - HELLO_W - GAP)
  const style = {
    left: `${left}px`,
    width: `${HELLO_W}px`,
    transformOrigin: above ? 'bottom center' : 'top center',
    '--tail-x': `${clamp(pos.x + SIZE / 2 - left, 22, HELLO_W - 22)}px`,
  }
  if (above) style.bottom = `${view.h - pos.y + 18}px`
  else style.top = `${pos.y + SIZE + 18}px`
  return style
})

const dismissHello = () => {
  window.clearTimeout(helloDelay)
  window.clearTimeout(helloTimer)
  helloOpen.value = false
}

const scrollToBottom = async () => {
  await nextTick()
  const list = listEl.value
  if (list) list.scrollTop = list.scrollHeight
}

const stickToBottom = () => {
  if (scrollFrame) return
  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = 0
    const list = listEl.value
    if (!list) return
    if (list.scrollHeight - list.scrollTop - list.clientHeight > 120) return
    list.scrollTop = list.scrollHeight
  })
}

const openChat = () => {
  dismissHello()
  layoutPanel()
  open.value = true
  chatError.value = ''
  nextTick(() => {
    scrollToBottom()
    inputEl.value?.focus()
  })
}

const closeChat = () => {
  open.value = false
  nextTick(() => btnEl.value?.focus({ preventScroll: true }))
}

const toggleChat = () => {
  if (open.value) closeChat()
  else openChat()
}

const toggleTheme = () => {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  try {
    localStorage.setItem(THEME_KEY, theme.value)
  } catch {
    // 忽略存储失败
  }
}

const newChat = () => {
  const pending = activeController
  if (pending) {
    skipAbortError = true
    pending.abort()
  }
  activeController = null
  messages.value = []
  streamId.value = ''
  chatError.value = ''
  sending.value = false
  draft.value = ''
  resetInputHeight()
  const id = makeSessionId()
  sessionId.value = id
  try {
    sessionStorage.setItem(SESSION_KEY, id)
  } catch {
    // 忽略存储失败
  }
  nextTick(() => inputEl.value?.focus())
}

const homePlace = () => {
  const mobile = view.w < 640
  const side = mobile ? 16 : 28
  const bottom = mobile ? 24 : Math.max(84, Math.round(view.h * 0.1))
  place(side, view.h - SIZE - bottom)
}

const onResize = () => {
  measure()
  homePlace()
  if (open.value) layoutPanel()
}

const startResize = (e, corner = 'br') => {
  if (e.pointerType === 'mouse' && e.button !== 0) return
  e.preventDefault()
  e.stopPropagation()
  e.currentTarget.setPointerCapture(e.pointerId)
  resizeStart = {
    px: e.clientX,
    py: e.clientY,
    w: size.w,
    h: size.h,
    left: anchor.left,
    top: anchor.top,
    corner,
  }
  resizing.value = true
}

const onResizeMove = (e) => {
  if (!resizeStart) return
  const dx = e.clientX - resizeStart.px
  const dy = e.clientY - resizeStart.py
  const { corner } = resizeStart
  const right = resizeStart.left + resizeStart.w
  const bottom = resizeStart.top + resizeStart.h
  const maxW = Math.min(PANEL_MAX_W, view.w - GAP * 2)
  const maxH = Math.min(PANEL_MAX_H, view.h - GAP * 2)
  let left = resizeStart.left
  let top = resizeStart.top
  let w = resizeStart.w
  let h = resizeStart.h

  if (corner === 'tl') {
    w = clamp(resizeStart.w - dx, PANEL_MIN_W, Math.min(maxW, right - GAP))
    h = clamp(resizeStart.h - dy, PANEL_MIN_H, Math.min(maxH, bottom - GAP))
    left = right - w
    top = bottom - h
  } else if (corner === 'tr') {
    w = clamp(resizeStart.w + dx, PANEL_MIN_W, Math.min(maxW, view.w - left - GAP))
    h = clamp(resizeStart.h - dy, PANEL_MIN_H, Math.min(maxH, bottom - GAP))
    top = bottom - h
  } else if (corner === 'bl') {
    w = clamp(resizeStart.w - dx, PANEL_MIN_W, Math.min(maxW, right - GAP))
    left = right - w
    h = clamp(resizeStart.h + dy, PANEL_MIN_H, Math.min(maxH, view.h - top - GAP))
  } else {
    w = clamp(resizeStart.w + dx, PANEL_MIN_W, Math.min(maxW, view.w - left - GAP))
    h = clamp(resizeStart.h + dy, PANEL_MIN_H, Math.min(maxH, view.h - top - GAP))
  }

  size.w = w
  size.h = h
  anchor.left = left
  anchor.top = top
}

const onResizeEnd = () => {
  resizeStart = null
  resizing.value = false
}

const onHeadDown = (e) => {
  if (view.w < 640) return
  if (e.pointerType === 'mouse' && e.button !== 0) return
  if (e.target.closest('button, a, input, textarea')) return
  e.preventDefault()
  e.currentTarget.setPointerCapture(e.pointerId)
  headStart = {
    px: e.clientX,
    py: e.clientY,
    left: anchor.left,
    top: anchor.top,
    x: pos.x,
    y: pos.y,
  }
}

const onHeadMove = (e) => {
  if (!headStart) return
  anchor.left = clamp(headStart.left + e.clientX - headStart.px, GAP, view.w - size.w - GAP)
  anchor.top = clamp(headStart.top + e.clientY - headStart.py, GAP, view.h - size.h - GAP)
}

const onHeadUp = () => {
  headStart = null
}

const onInput = (e) => {
  const el = e.target
  el.style.height = 'auto'
  el.style.height = `${Math.min(el.scrollHeight, 96)}px`
}

const resetInputHeight = () => {
  if (inputEl.value) inputEl.value.style.height = ''
}

const request = async () => {
  if (sending.value) return
  const history = messages.value.slice(-12).map((m) => ({ role: m.role, content: m.text }))
  if (!history.length || history[history.length - 1].role !== 'user') return

  chatError.value = ''
  sending.value = true
  streamId.value = ''
  scrollToBottom()

  const controller = new AbortController()
  activeController = controller
  const timer = setTimeout(() => controller.abort(), 90000)
  let reply = null

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'text/event-stream' },
      signal: controller.signal,
      body: JSON.stringify({ messages: history, stream: true, sessionId: sessionId.value }),
    })

    if (!res.ok || !res.body) {
      const data = await res.json().catch(() => ({}))
      throw new Error(data.error || '助手暂时不可用，请稍后再试')
    }

    messages.value.push({ id: `a${++msgSeq}`, role: 'assistant', text: '' })
    reply = messages.value[messages.value.length - 1]
    streamId.value = reply.id
    scrollToBottom()

    const reader = res.body.getReader()
    const decoder = new TextDecoder()
    let buffer = ''

    for (;;) {
      const { value, done } = await reader.read()
      if (done) break
      buffer += decoder.decode(value, { stream: true })
      let index
      while ((index = buffer.indexOf('\n\n')) !== -1) {
        const event = buffer.slice(0, index)
        buffer = buffer.slice(index + 2)
        for (const line of event.split('\n')) {
          if (!line.startsWith('data:')) continue
          const payload = line.slice(5).trim()
          if (!payload || payload === '[DONE]') continue
          let chunk = null
          try {
            chunk = JSON.parse(payload)
          } catch {
            continue
          }
          if (chunk.error) throw new Error(chunk.error)
          if (chunk.delta) {
            reply.text += chunk.delta
            stickToBottom()
          }
        }
      }
    }

    if (!reply.text.trim()) throw new Error('助手暂时不可用，请稍后再试')
    reply.text = reply.text.trim()
  } catch (err) {
    if (reply && !reply.text.trim()) {
      messages.value = messages.value.filter((m) => m.id !== reply.id)
    }
    chatError.value =
      err?.name === 'AbortError'
        ? skipAbortError
          ? ''
          : '回复超时，请重试'
        : err?.message || '网络异常，请稍后再试'
  } finally {
    clearTimeout(timer)
    streamId.value = ''
    sending.value = false
    activeController = null
    skipAbortError = false
    scrollToBottom()
  }
}

const send = (text) => {
  if (sending.value) return
  const content = String(text ?? draft.value).trim()
  if (!content) return
  draft.value = ''
  resetInputHeight()
  chatError.value = ''
  messages.value.push({ id: `u${++msgSeq}`, role: 'user', text: content })
  request()
}

const retry = () => {
  if (sending.value) return
  while (messages.value.length && messages.value[messages.value.length - 1].role === 'assistant') {
    messages.value.pop()
  }
  request()
}

const onEnter = (e) => {
  if (e.isComposing || e.keyCode === 229) return
  e.preventDefault()
  send()
}

const onKeydown = (e) => {
  if (e.key === 'Escape' && open.value) closeChat()
}

onMounted(() => {
  measure()
  homePlace()

  window.addEventListener('resize', onResize)
  document.addEventListener('keydown', onKeydown)

  helloDelay = window.setTimeout(() => {
    helloOpen.value = true
    helloTimer = window.setTimeout(() => {
      helloOpen.value = false
    }, 15000)
  }, 700)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize)
  document.removeEventListener('keydown', onKeydown)
  window.clearTimeout(helloDelay)
  window.clearTimeout(helloTimer)
  if (scrollFrame) cancelAnimationFrame(scrollFrame)
  activeController?.abort()
})
</script>

<template>
  <div class="bot" :style="{ left: `${pos.x}px`, top: `${pos.y}px` }">
    <button
      ref="btnEl"
      class="bot__btn"
      type="button"
      aria-label="小知，知其云官网助手，点击对话"
      :aria-expanded="open"
      aria-haspopup="dialog"
      @click="toggleChat"
    >
      <svg class="bot__icon" viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false">
        <g stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M24.8 12.3A21 21 0 1 1 12.3 24.8" />
          <g transform="translate(1 1)">
            <path
              d="M22 40c-2.9 0-5.2-2.2-5.2-4.9 0-2.3 1.6-4.2 3.7-4.7.4-3.1 3-5.5 6.1-5.5 1.4 0 2.7.4 3.7 1.2 1.1-1.9 3.1-3.1 5.4-3.1 3 0 5.4 2.1 5.9 4.9 2.2.3 3.9 2.2 3.9 4.4 0 2.5-2 4.6-4.6 4.6H22z"
              fill="#fff"
              stroke-width="2.8"
            />
          </g>
        </g>
        <circle cx="18" cy="18" r="2.4" style="fill: var(--brand)" />
      </svg>
    </button>

    <Transition name="hello-pop">
      <div
        v-if="helloOpen"
        class="hello"
        :class="helloAbove ? 'is-above' : 'is-below'"
        :style="helloStyle"
        role="status"
      >
        <span class="hello__text">{{ HELLO_TEXT }}</span>
        <button class="hello__close" type="button" aria-label="关闭提示" @click="dismissHello">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
        </button>
      </div>
    </Transition>

    <Transition name="chat-pop">
      <section
        v-if="open"
        class="chat"
        :class="{ 'is-dark': theme === 'dark' }"
        :style="panelStyle"
        role="dialog"
        aria-label="小知对话窗口"
      >
        <div class="chat__aura" aria-hidden="true"></div>

        <header
          class="chat__head"
          :class="{ 'is-grabbable': view.w >= 640 }"
          @pointerdown="onHeadDown"
          @pointermove="onHeadMove"
          @pointerup="onHeadUp"
          @pointercancel="onHeadUp"
        >
          <span class="chat__avatar" aria-hidden="true">
            <svg viewBox="0 0 64 64" fill="none">
              <path d="M24.8 12.3A21 21 0 1 1 12.3 24.8" stroke="currentColor" stroke-width="5" stroke-linecap="round" />
              <path
                d="M22 40c-2.9 0-5.2-2.2-5.2-4.9 0-2.3 1.6-4.2 3.7-4.7.4-3.1 3-5.5 6.1-5.5 1.4 0 2.7.4 3.7 1.2 1.1-1.9 3.1-3.1 5.4-3.1 3 0 5.4 2.1 5.9 4.9 2.2.3 3.9 2.2 3.9 4.4 0 2.5-2 4.6-4.6 4.6H22z"
                stroke="currentColor"
                stroke-width="3.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                transform="translate(1.92 1.92) scale(.94)"
              />
              <circle cx="18.2" cy="18.2" r="3.4" style="fill: var(--brand)" />
            </svg>
          </span>
          <span class="chat__who">
            <strong>小知</strong>
            <small><i aria-hidden="true"></i>在线 · 知其云官网助手</small>
          </span>
          <div class="chat__tools">
            <button
              class="chat__tool"
              type="button"
              aria-label="开始新对话"
              data-tip="新对话"
              @click="newChat"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4.5 19.5h3.6L18.7 9a1.9 1.9 0 0 0-2.7-2.7L5.4 16.9l-.9 2.6z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" />
                <path d="M13.9 7.9l3.2 3.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
              </svg>
            </button>
            <button
              class="chat__tool"
              type="button"
              :aria-label="theme === 'dark' ? '切换浅色模式' : '切换深色模式'"
              :data-tip="theme === 'dark' ? '切换浅色模式' : '切换深色模式'"
              @click="toggleTheme"
            >
              <svg v-if="theme === 'dark'" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.7" />
                <path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
              </svg>
              <svg v-else viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.4 8.4 0 1 0 10.2 10.2z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" />
              </svg>
            </button>
          </div>
          <button class="chat__close" type="button" aria-label="关闭对话" @click="closeChat">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            </svg>
          </button>
        </header>

        <div ref="listEl" class="chat__list">
          <section v-if="!hasUserMessage" class="chat__hero" aria-label="小知介绍">
            <h2>Hi，我是小知～</h2>
            <p>知其云官网助手。业务方向、场景案例和合作方式都可以问我。</p>

            <div class="chat__suggests">
              <button
                v-for="q in suggestions"
                :key="q"
                class="chat__suggest"
                type="button"
                @click="send(q)"
              >
                <span class="chat__suggest-icon" aria-hidden="true">
                  <svg viewBox="0 0 16 16" fill="none">
                    <path d="M8 1.8l1.45 3.75L13.2 7l-3.75 1.45L8 12.2 6.55 8.45 2.8 7l3.75-1.45L8 1.8z" fill="currentColor" />
                  </svg>
                </span>
                <span class="chat__suggest-text">{{ q }}</span>
                <svg class="chat__suggest-arrow" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8h9M9.2 4.6 12.6 8l-3.4 3.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>
            </div>
          </section>

          <div
            v-for="m in messages"
            v-show="m.text"
            :key="m.id"
            class="msg"
            :class="[m.role, { 'is-streaming': m.id === streamId }]"
          >
            {{ m.text }}
          </div>

          <div v-if="showTyping" class="msg assistant typing" aria-label="正在回复">
            <span></span><span></span><span></span>
          </div>
        </div>

        <div v-if="chatError" class="chat__error" role="alert">
          <span>{{ chatError }}</span>
          <button type="button" @click="retry">重试</button>
        </div>

        <div class="chat__dock">
          <form class="chat__form" @submit.prevent="send()">
            <div class="chat__field">
              <textarea
                ref="inputEl"
                v-model="draft"
                rows="1"
                maxlength="500"
                placeholder="问问业务、场景或合作方式…"
                aria-label="输入消息"
                @input="onInput"
                @keydown.enter.exact="onEnter"
              ></textarea>
              <button
                class="chat__send"
                type="submit"
                :disabled="!draft.trim() || sending"
                aria-label="发送"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 11.5 20 4l-7.5 16-2.4-6.1L4 11.5z" fill="currentColor" />
                </svg>
              </button>
            </div>
          </form>

          <footer class="chat__foot">
            <span>AI 生成内容仅供参考</span>
            <RouterLink to="/contact" @click="closeChat">联系我们 · 预约沟通 →</RouterLink>
          </footer>
        </div>

        <template v-if="view.w >= 640">
          <button
            v-for="c in resizeCorners"
            :key="c.key"
            class="chat__resize"
            :class="[`is-${c.key}`, { 'is-active': resizing }]"
            type="button"
            :aria-label="`拖动${c.label}调整窗口大小`"
            @pointerdown="startResize($event, c.key)"
            @pointermove="onResizeMove"
            @pointerup="onResizeEnd"
            @pointercancel="onResizeEnd"
          ></button>
        </template>
      </section>
    </Transition>
  </div>
</template>
