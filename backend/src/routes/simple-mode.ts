import { Router } from 'express'
import { getSimpleMode, updateSimpleMode } from '../controllers/simpleModeController'
import { requireAuth } from '../middleware/auth'

const router = Router()
router.use(requireAuth)

router.get('/:profileId', getSimpleMode)
router.put('/:profileId', updateSimpleMode)

export default router
