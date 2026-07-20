import { Router } from 'express'
import { login, register, googleAuth, appleAuth, forgotPassword, me } from '../controllers/authController'
import { requireAuth } from '../middleware/auth'

const router = Router()

router.post('/login', login)
router.post('/register', register)
router.post('/google', googleAuth)
router.post('/apple', appleAuth)
router.post('/forgot-password', forgotPassword)
router.get('/me', requireAuth, me)

export default router
