import { Router } from 'express'
import { sendMessage, getHistory, clearHistory } from '../controllers/aiController'
import { requireAuth } from '../middleware/auth'

const router = Router()
router.use(requireAuth)

router.post('/message', sendMessage)
router.get('/history', getHistory)
router.delete('/history', clearHistory)

export default router
