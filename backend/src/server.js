import express from 'express'
import cors from 'cors'
import compression from 'compression'
import { existsSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { CHAT_SYSTEM_PROMPT } from './site-knowledge.js'
import { insertContact, isDbEnabled, logChat, pingDb } from './db.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

if (typeof process.loadEnvFile === 'function') {
  try {
    process.loadEnvFile(path.resolve(__dirname, '../.env'))
  } catch {}
}

const dataDir = path.resolve(__dirname, '../data')
const dataFile = path.join(dataDir, 'messages.json')
const distDir = path.resolve(__dirname, '../../frontend/dist')
const uploadsDir = path.resolve(__dirname, '../uploads')
const port = Number(process.env.PORT) || 3001

const RATE_WINDOW = 10 * 60 * 1000
const RATE_MAX = 5
const CHAT_MAX = 30

const WECOM_WEBHOOK_URL = String(process.env.WECOM_WEBHOOK_URL || '').trim()
const DEEPSEEK_API_KEY = String(process.env.DEEPSEEK_API_KEY || '').trim()
const DEEPSEEK_BASE_URL = String(process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com').replace(/\/+$/, '')
const DEEPSEEK_MODEL = String(process.env.DEEPSEEK_MODEL || 'deepseek-chat').trim()
const CHAT_TIMEOUT = 30 * 1000
const CHAT_STREAM_TIMEOUT = 90 * 1000
const CHAT_ROLES = new Set(['user', 'assistant'])

const app = express()
app.disable('x-powered-by')

const corsOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5180,http://127.0.0.1:5180')
  .split(',')
  .map((item) => item.trim())
  .filter(Boolean)

app.use(cors({ origin: corsOrigins }))
app.use(
  compression({
    threshold: 1024,
    filter: (req, res) => {
      if (String(res.getHeader('Content-Type') || '').includes('text/event-stream')) return false
      return compression.filter(req, res)
    },
  }),
)
app.use(express.json({ limit: '120kb' }))

const clean = (value, max) => String(value ?? '').trim().slice(0, max)

const shanghaiTime = (date) =>
  new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date)

async function notifyWecom(record, meta) {
  if (!WECOM_WEBHOOK_URL) return
  const need =
    record.message.length > 400 ? `${record.message.slice(0, 400)}…（完整内容已存留言记录）` : record.message
  const content = [
    '**【官网新留言】**',
    `> 姓名：${record.name}`,
    `> 电话：${record.phone}`,
    `> 公司：${record.company || '未填写'}`,
    `> 需求：${need || '未填写'}`,
    `> 时间：${shanghaiTime(new Date(record.createdAt))}`,
    `> 来源：${meta.referer || '官网联系我们'} · IP ${meta.ip}`,
  ].join('\n')

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 8000)
  try {
    const res = await fetch(WECOM_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({ msgtype: 'markdown', markdown: { content } }),
    })
    const data = await res.json().catch(() => null)
    if (!res.ok || (data && data.errcode !== 0)) {
      console.error('[wecom] 推送失败', res.status, data?.errcode ?? '', data?.errmsg || '')
    } else {
      console.log('[wecom] 已推送留言', record.id)
    }
  } catch (err) {
    console.error('[wecom] 推送异常', err?.name || err?.message || err)
  } finally {
    clearTimeout(timer)
  }
}

let writeQueue = Promise.resolve()

const attempts = new Map()
const chatAttempts = new Map()

function hitRate(map, ip, max) {
  const now = Date.now()
  const entry = map.get(ip)
  if (!entry || now > entry.resetAt) {
    map.set(ip, { count: 1, resetAt: now + RATE_WINDOW })
    return false
  }
  entry.count += 1
  return entry.count > max
}

const rateLimited = (ip) => hitRate(attempts, ip, RATE_MAX)

const sweeper = setInterval(() => {
  const now = Date.now()
  for (const [ip, entry] of attempts) {
    if (now > entry.resetAt) attempts.delete(ip)
  }
  for (const [ip, entry] of chatAttempts) {
    if (now > entry.resetAt) chatAttempts.delete(ip)
  }
}, RATE_WINDOW)
sweeper.unref()

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'zhiqi-site-api',
    uptime: Math.round(process.uptime()),
    time: new Date().toISOString(),
  })
})

app.post('/api/contact', async (req, res) => {
  const ip = req.ip || req.socket.remoteAddress || 'unknown'
  if (rateLimited(ip)) {
    return res.status(429).json({ ok: false, error: '提交过于频繁，请十分钟后再试' })
  }

  if (clean(req.body?.website, 100)) {
    return res.json({ ok: true })
  }

  const name = clean(req.body?.name, 40)
  const phone = clean(req.body?.phone, 40)
  const company = clean(req.body?.company, 80)
  const message = clean(req.body?.message, 2000)

  if (!name) {
    return res.status(400).json({ ok: false, error: '请填写姓名' })
  }
  if (!phone) {
    return res.status(400).json({ ok: false, error: '请填写联系电话' })
  }
  if (!/^[\d+\-\s()]{6,20}$/.test(phone)) {
    return res.status(400).json({ ok: false, error: '联系电话格式不正确' })
  }

  const record = {
    id: Date.now().toString(36),
    name,
    phone,
    company,
    message,
    createdAt: new Date().toISOString(),
  }

  const meta = {
    ip,
    referer: clean(req.get('referer'), 200),
    userAgent: clean(req.get('user-agent'), 255),
  }

  try {
    let stored = false
    if (isDbEnabled()) {
      try {
        await insertContact(record, meta)
        stored = true
      } catch (err) {
        console.error('[db] 留言入库失败，回落 JSON 文件', err?.code || err?.message || err)
      }
    }

    if (!stored) {
      writeQueue = writeQueue.then(async () => {
        await mkdir(dataDir, { recursive: true })
        let list = []
        try {
          list = JSON.parse(await readFile(dataFile, 'utf8'))
        } catch {
          list = []
        }
        list.push(record)
        await writeFile(dataFile, JSON.stringify(list, null, 2), 'utf8')
      })
      await writeQueue
    }

    void notifyWecom(record, meta)
    res.json({ ok: true })
  } catch (err) {
    console.error('[contact] 写入失败', err)
    res.status(500).json({ ok: false, error: '提交失败，请稍后重试' })
  }
})

app.post('/api/chat', async (req, res) => {
  const ip = req.ip || req.socket.remoteAddress || 'unknown'
  if (hitRate(chatAttempts, ip, CHAT_MAX)) {
    return res.status(429).json({ ok: false, error: '提问有点频繁，稍后再试或直接联系我们' })
  }

  if (!DEEPSEEK_API_KEY) {
    return res.status(503).json({ ok: false, error: '助手暂时不可用，请稍后再试或直接联系我们' })
  }

  const raw = Array.isArray(req.body?.messages) ? req.body.messages : []
  const history = raw
    .filter((m) => m && CHAT_ROLES.has(m.role) && typeof m.content === 'string')
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, 2000) }))
    .filter((m) => m.content)
    .slice(-12)

  if (!history.length || history[history.length - 1].role !== 'user') {
    return res.status(400).json({ ok: false, error: '消息格式不正确' })
  }

  const sessionId = clean(req.body?.sessionId, 64)
  const chatIp = ip
  void logChat(sessionId, 'user', history[history.length - 1].content, chatIp)

  const controller = new AbortController()
  const wantsStream = req.body?.stream === true
  const timer = setTimeout(
    () => controller.abort(),
    wantsStream ? CHAT_STREAM_TIMEOUT : CHAT_TIMEOUT,
  )
  res.on('close', () => {
    if (!res.writableEnded) controller.abort()
  })

  try {
    const upstream = await fetch(`${DEEPSEEK_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${DEEPSEEK_API_KEY}`,
      },
      signal: controller.signal,
      body: JSON.stringify({
        model: DEEPSEEK_MODEL,
        messages: [{ role: 'system', content: CHAT_SYSTEM_PROMPT }, ...history],
        temperature: 0.6,
        max_tokens: 800,
        stream: wantsStream,
      }),
    })

    if (!upstream.ok) {
      const data = await upstream.json().catch(() => null)
      console.error('[chat] DeepSeek', upstream.status, data?.error?.message || '')
      if (upstream.status === 401) {
        return res.status(502).json({ ok: false, error: '助手鉴权失败，请联系管理员检查 API Key' })
      }
      if (upstream.status === 402) {
        return res.status(502).json({ ok: false, error: '助手额度不足，请稍后再试或直接联系我们' })
      }
      if (upstream.status === 429) {
        return res.status(429).json({ ok: false, error: '提问有点频繁，稍后再试' })
      }
      return res.status(502).json({ ok: false, error: '助手暂时不可用，请稍后再试或直接联系我们' })
    }

    if (!wantsStream) {
      const data = await upstream.json().catch(() => null)
      const reply = data?.choices?.[0]?.message?.content?.trim()
      if (!reply) {
        console.error('[chat] 上游没有返回内容')
        return res.status(502).json({ ok: false, error: '助手暂时不可用，请稍后再试' })
      }
      void logChat(sessionId, 'assistant', reply, chatIp)
      return res.json({ ok: true, reply, model: DEEPSEEK_MODEL })
    }

    res.status(200)
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8')
    res.setHeader('Cache-Control', 'no-cache, no-transform')
    res.setHeader('Connection', 'keep-alive')
    res.setHeader('X-Accel-Buffering', 'no')
    res.flushHeaders?.()

    const write = (payload) => {
      if (!res.writableEnded) res.write(`data: ${JSON.stringify(payload)}\n\n`)
    }

    const reader = upstream.body.getReader()
    const decoder = new TextDecoder()
    let buffer = ''
    let full = ''

    for (;;) {
      const { value, done } = await reader.read()
      if (done) break
      buffer += decoder.decode(value, { stream: true })
      let index
      while ((index = buffer.indexOf('\n')) !== -1) {
        const line = buffer.slice(0, index).trim()
        buffer = buffer.slice(index + 1)
        if (!line.startsWith('data:')) continue
        const payload = line.slice(5).trim()
        if (!payload || payload === '[DONE]') continue
        let chunk = null
        try {
          chunk = JSON.parse(payload)
        } catch {
          continue
        }
        const delta = chunk?.choices?.[0]?.delta?.content
        if (delta) {
          full += delta
          write({ delta })
        }
      }
    }

    if (!full.trim()) {
      console.error('[chat] 流式返回为空')
      write({ error: '助手暂时不可用，请稍后再试' })
    } else {
      void logChat(sessionId, 'assistant', full, chatIp)
      write({ done: true })
    }
    res.end()
  } catch (err) {
    const aborted = err?.name === 'AbortError'
    if (!aborted) console.error('[chat] 请求失败', err?.message || err)
    const message = aborted
      ? '助手响应超时，请稍后再试'
      : '助手暂时不可用，请稍后再试或直接联系我们'
    if (res.headersSent) {
      if (!res.writableEnded) {
        res.write(`data: ${JSON.stringify({ error: message })}\n\n`)
        res.end()
      }
      return
    }
    res.status(aborted ? 504 : 502).json({ ok: false, error: message })
  } finally {
    clearTimeout(timer)
  }
})

app.use('/api', (_req, res) => {
  res.status(404).json({ ok: false, error: 'Not found' })
})

app.use(
  '/uploads',
  express.static(uploadsDir, {
    index: false,
    setHeaders(res) {
      res.setHeader('Cache-Control', 'no-cache')
    },
  }),
)

app.use('/uploads', (_req, res) => {
  res.status(404).send('Not found')
})

if (existsSync(path.join(distDir, 'index.html'))) {
  const imagesDir = path.join(distDir, 'images')

  app.use((req, res, next) => {
    if (!req.path.startsWith('/images/') || !req.path.endsWith('.webp')) return next()
    if (!String(req.headers.accept || '').includes('image/avif')) return next()
    const avifPath = path.resolve(distDir, `.${req.path.replace(/\.webp$/, '.avif')}`)
    if (!avifPath.startsWith(imagesDir + path.sep) || !existsSync(avifPath)) return next()
    res.vary('Accept')
    res.setHeader('Content-Type', 'image/avif')
    res.setHeader('Cache-Control', 'public, max-age=604800')
    res.sendFile(avifPath)
  })

  app.use(
    express.static(distDir, {
      index: false,
      setHeaders(res, filePath) {
        if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
        } else if (filePath.includes(`${path.sep}images${path.sep}`)) {
          res.vary('Accept')
          res.setHeader('Cache-Control', 'public, max-age=604800')
        } else {
          res.setHeader('Cache-Control', 'no-cache')
        }
      },
    }),
  )

  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next()
    res.sendFile(path.join(distDir, 'index.html'))
  })
} else {
  console.warn('[api] 未找到前端构建产物，仅提供 API。先运行 npm run build')
}

app.use((req, res) => {
  res.status(404).send('Not found')
})

app.use((err, _req, res, _next) => {
  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({ ok: false, error: '请求格式不正确' })
  }
  console.error('[api] 未处理异常', err)
  res.status(500).json({ ok: false, error: '服务器错误' })
})

app.listen(port, () => {
  console.log(`[api] http://localhost:${port}  health: /api/health`)
  if (existsSync(path.join(distDir, 'index.html'))) {
    console.log(`[api] 正在托管前端：${distDir}`)
  }
  if (!DEEPSEEK_API_KEY) {
    console.warn('[chat] 未配置 DEEPSEEK_API_KEY，请在 backend/.env 填写后重启')
  } else {
    console.log(`[chat] DeepSeek 已配置：${DEEPSEEK_BASE_URL} · ${DEEPSEEK_MODEL}`)
  }
  if (!WECOM_WEBHOOK_URL) {
    console.warn('[wecom] 未配置 WECOM_WEBHOOK_URL，留言只保存不推送')
  } else {
    console.log('[wecom] 留言通知已配置')
  }
  if (!isDbEnabled()) {
    console.warn('[db] 未配置 MySQL，留言写入 data/messages.json')
  } else {
    pingDb().then((result) => {
      if (result.ok) {
        console.log(
          `[db] MySQL 已连接：${process.env.DB_HOST}:${process.env.DB_PORT || 3306}/${process.env.DB_NAME}`,
        )
      } else {
        console.error(`[db] MySQL 连接失败（${result.reason}），留言将回落 JSON`)
      }
    })
  }
})
