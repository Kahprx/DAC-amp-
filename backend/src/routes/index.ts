import { Router } from 'express'
import headphones from './headphones'
import session from './session'
import auth from './auth'

const router = Router()

router.use('/headphones', headphones)
router.use('/session', session)
router.use('/auth', auth)

export default router
