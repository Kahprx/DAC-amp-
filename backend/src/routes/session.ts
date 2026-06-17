import { Router } from 'express'
import * as ctrl from '../controllers/sessionController'
import { authenticate } from '../middleware/auth'

const router = Router()

router.post('/select-headphone', authenticate, ctrl.selectHeadphone)
router.get('/current', authenticate, ctrl.getCurrentSession)

export default router
