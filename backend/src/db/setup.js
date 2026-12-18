import { initializeDatabase } from './init.js'
import { pool } from '../config/database.js'
try { await initializeDatabase() } finally { await pool.end() }
