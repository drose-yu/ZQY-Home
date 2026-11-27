import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import mysql from 'mysql2/promise'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

if (typeof process.loadEnvFile === 'function') {
  try {
    process.loadEnvFile(path.resolve(__dirname, '../.env'))
  } catch {}
}

const config = {
  host: String(process.env.DB_HOST || '').trim(),
  port: Number(process.env.DB_PORT) || 3306,
  user: String(process.env.DB_USER || '').trim(),
  password: String(process.env.DB_PASSWORD || ''),
  database: String(process.env.DB_NAME || '').trim(),
  charset: 'utf8mb4',
  timezone: '+08:00',
  multipleStatements: true,
}

if (!config.host || !config.user || !config.database) {
  console.error('缺少 DB_HOST / DB_USER / DB_NAME，检查 backend/.env')
  process.exit(1)
}

const dataFile = path.resolve(__dirname, '../data/messages.json')
const schemaFile = path.resolve(__dirname, '../db/schema.sql')

const conn = await mysql.createConnection(config)
try {
  const schema = await readFile(schemaFile, 'utf8')
  try {
    await conn.query(schema)
  } catch (err) {
    if (err?.code === 'ER_TABLEACCESS_DENIED_ERROR' || err?.code === 'ER_DBACCESS_DENIED_ERROR') {
      console.warn('[migrate] 当前账号没有建表权限，跳过建表；请先由管理员执行 backend/db/schema.sql')
    } else {
      throw err
    }
  }

  let records = []
  try {
    records = JSON.parse(await readFile(dataFile, 'utf8'))
  } catch {
    records = []
  }

  let inserted = 0
  let skipped = 0
  for (const item of records) {
    const phone = String(item.phone || '').trim()
    const createdAt = item.createdAt ? new Date(item.createdAt) : new Date()
    if (!phone) continue
    const [rows] = await conn.execute(
      'SELECT id FROM contact_messages WHERE phone = ? AND created_at = ? LIMIT 1',
      [phone, createdAt],
    )
    if (rows.length) {
      skipped += 1
      continue
    }
    await conn.execute(
      `INSERT INTO contact_messages
         (name, phone, company, message, ip, referer, user_agent, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        String(item.name || '').slice(0, 40),
        phone.slice(0, 40),
        String(item.company || '').slice(0, 80),
        String(item.message || ''),
        '',
        '',
        '',
        createdAt,
      ],
    )
    inserted += 1
  }

  console.log(`迁移完成：JSON 共 ${records.length} 条，新写入 ${inserted} 条，已存在跳过 ${skipped} 条`)
} finally {
  await conn.end()
}
