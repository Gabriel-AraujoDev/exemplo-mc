import { Router } from 'express'
import { getFaqs, getPosts, getRules, getTeam } from '../controllers/contentController.js'
const router = Router()
router.get('/faqs', getFaqs)
router.get('/posts', getPosts)
router.get('/rules', getRules)
router.get('/team', getTeam)
export default router
