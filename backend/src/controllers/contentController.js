import { pool } from '../config/database.js'

export async function getFaqs(_request, response, next) {
  try {
    const result = await pool.query('SELECT question, answer FROM faq_items ORDER BY position, id')
    response.json({ data: result.rows })
  } catch (error) { next(error) }
}

export async function getPosts(_request, response, next) {
  try {
    const result = await pool.query('SELECT tag, title, description AS "desc", date_label AS date, image FROM posts ORDER BY position, id')
    response.json({ data: result.rows })
  } catch (error) { next(error) }
}

export async function getRules(_request, response, next) {
  try {
    const result = await pool.query(`SELECT c.category, COALESCE(json_agg(r.content ORDER BY r.position, r.id) FILTER (WHERE r.id IS NOT NULL), '[]'::json) AS rules FROM rule_categories c LEFT JOIN rules r ON r.category_id = c.id GROUP BY c.id ORDER BY c.position, c.id`)
    response.json({ data: result.rows })
  } catch (error) { next(error) }
}

export async function getTeam(_request, response, next) {
  try {
    const result = await pool.query('SELECT name, role, description AS "desc", avatar FROM team_members ORDER BY position, id')
    response.json({ data: result.rows })
  } catch (error) { next(error) }
}
