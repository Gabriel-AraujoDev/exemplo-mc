import 'dotenv/config'
import { createInterface } from 'node:readline'
import { emitKeypressEvents } from 'node:readline'
import argon2 from 'argon2'
import { pool } from '../config/database.js'

function ask(question) {
  const rl = createInterface({ input: process.stdin, output: process.stdout })
  return new Promise((resolve) => rl.question(question, (answer) => { rl.close(); resolve(answer.trim()) }))
}
function askHidden(question) {
  if (!process.stdin.isTTY || !process.stdin.setRawMode) return ask(`${question} (input hidden only in an interactive terminal): `)
  return new Promise((resolve) => {
    const stdin = process.stdin
    emitKeypressEvents(stdin)
    stdin.setRawMode(true)
    process.stdout.write(question)
    let value = ''
    const onKey = (character, key) => {
      if (key.name === 'return') {
        stdin.off('keypress', onKey)
        stdin.setRawMode(false)
        process.stdout.write('\n')
        resolve(value)
      } else if (key.name === 'backspace') value = value.slice(0, -1)
      else if (key.ctrl && key.name === 'c') { stdin.setRawMode(false); process.exit(130) }
      else if (!key.ctrl && !key.meta && character) value += character
    }
    stdin.on('keypress', onKey)
    stdin.resume()
  })
}

try {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required')
  const count = await pool.query('SELECT COUNT(*)::int AS total FROM admin_users')
  if (count.rows[0].total > 0) throw new Error('An administrator already exists. Provisioning is limited to one initial administrator.')
  const username = await ask('Admin username: ')
  const email = await ask('Admin email: ')
  const password = await askHidden('Admin password (minimum 12 characters): ')
  if (!/^[a-zA-Z0-9_-]{3,40}$/.test(username)) throw new Error('Username must contain 3-40 letters, numbers, underscores or hyphens')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) throw new Error('Enter a valid email address')
  if (password.length < 12 || password.length > 128) throw new Error('Password must contain 12-128 characters')
  const hash = await argon2.hash(password, { type: argon2.argon2id, memoryCost: 65536, timeCost: 3, parallelism: 1 })
  await pool.query('INSERT INTO admin_users (username, email, password_hash) VALUES ($1, $2, $3)', [username, email.toLowerCase(), hash])
  console.log('Initial administrator created successfully.')
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
} finally { await pool.end() }
