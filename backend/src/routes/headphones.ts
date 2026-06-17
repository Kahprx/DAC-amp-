import { Router } from 'express'
import * as ctrl from '../controllers/headphonesController'

const router = Router()

router.get('/', ctrl.listHeadphones)
router.get('/featured', ctrl.getFeatured)
router.get('/:id', ctrl.getHeadphone)
router.get('/:id/profile', ctrl.getProfile)
router.get('/:id/presets', ctrl.getPresets)

export default router
