import { Router } from 'express'
import { listItems, getItem, purchaseItem, getUserPurchases } from '../controllers/marketplaceController'
import { requireAuth } from '../middleware/auth'

const router = Router()

router.get('/', listItems)
router.get('/:id', getItem)
router.post('/:id/purchase', requireAuth, purchaseItem)
router.get('/user/purchases', requireAuth, getUserPurchases)

export default router
