import { Router } from 'express'
import { checkFirmware, getFirmwareHistory, startUpdate, updateProgress } from '../controllers/firmwareController'
import { requireAuth } from '../middleware/auth'

const router = Router()
router.use(requireAuth)

router.get('/check', checkFirmware)
router.get('/history', getFirmwareHistory)
router.post('/start', startUpdate)
router.put('/progress', updateProgress)

export default router
