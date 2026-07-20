import { Router } from 'express'
import { registerDevice, getDevice, updateDevice, disconnectDevice, getDeviceSettings, updateDeviceSettings } from '../controllers/deviceController'
import { requireAuth } from '../middleware/auth'

const router = Router()
router.use(requireAuth)

router.post('/register', registerDevice)
router.get('/current', getDevice)
router.put('/current', updateDevice)
router.post('/disconnect', disconnectDevice)
router.get('/settings', getDeviceSettings)
router.put('/settings', updateDeviceSettings)

export default router
