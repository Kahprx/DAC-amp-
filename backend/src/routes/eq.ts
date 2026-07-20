import { Router } from 'express'
import { getEqBands, updateEqBands, resetEq } from '../controllers/eqController'
import { requireAuth } from '../middleware/auth'

const router = Router()
router.use(requireAuth)

router.get('/:profileId', getEqBands)
router.put('/:profileId', updateEqBands)
router.post('/:profileId/reset', resetEq)

export default router
