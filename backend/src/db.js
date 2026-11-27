import mysql from 'mysql2/promise'

let pool = null
let initialized = false

function getPool() {
  if (initialized) return pool
  initialized = true
  const config = {
    host: String(process.env.DB_HOST || '').trim(),
    port: Number(process.env.DB_PORT) || 3306,
    user: String(process.env.DB_USER || '').trim(),
    password: String(process.env.DB_PASSWORD || ''),
    database: String(process.env.DB_NAME || '').trim(),
    waitForConnections: true,
    connectionLimit: 5,
    charset: 'utf8mb4',
    timezone: '+08:00',
  }
  if (config.host && config.user && config.database) {
    pool = mysql.createPool(config)
  }
  return pool
}

export const isDbEnabled = () => Boolean(getPool())

export async function insertContact(record, meta) {
  const p = getPool()
  if (!p) return false
  await p.execute(
    `INSERT INTO contact_messages
       (name, phone, company, message, ip, referer, user_agent, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      record.name,
      record.phone,
      record.company || '',
      record.message || '',
      meta.ip || '',
      meta.referer || '',
      meta.userAgent || '',
      new Date(record.createdAt),
    ],
  )
  return true
}

export async function logChat(sessionId, role, content, ip) {
  const p = getPool()
  if (!p) return
  try {
    await p.execute(
      'INSERT INTO chat_logs (session_id, role, content, ip) VALUES (?, ?, ?, ?)',
      [String(sessionId || '').slice(0, 64), role, String(content || '').slice(0, 4000), String(ip || '')],
    )
  } catch (err) {
    console.error('[db] 对话记录写入失败', err?.code || err?.message || err)
  }
}

export async function pingDb() {
  const p = getPool()
  if (!p) return { ok: false, reason: '未配置 DB_HOST/DB_USER/DB_NAME' }
  try {
    await p.query('SELECT 1')
    return { ok: true }
  } catch (err) {
    return { ok: false, reason: err?.code || err?.message || String(err) }
  }
}
