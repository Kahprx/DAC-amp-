import { Router } from 'express'
import * as ctrl from '../controllers/sessionController'
import { requireAuth } from '../middleware/auth'

const router = Router()

router.post('/select-headphone', requireAuth, ctrl.selectHeadphone)
router.get('/current', requireAuth, ctrl.getCurrentSession)

export default router
