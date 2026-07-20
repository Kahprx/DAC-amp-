import { Router } from 'express'
import { listProfiles, getProfile, createProfile, updateProfile, deleteProfile, duplicateProfile, setActiveProfile, importProfile, exportProfile } from '../controllers/profileController'
import { requireAuth } from '../middleware/auth'

const router = Router()
router.use(requireAuth)

router.get('/', listProfiles)
router.get('/:id', getProfile)
router.post('/', createProfile)
router.put('/:id', updateProfile)
router.delete('/:id', deleteProfile)
router.post('/:id/duplicate', duplicateProfile)
router.post('/:id/activate', setActiveProfile)
router.post('/import', importProfile)
router.get('/:id/export', exportProfile)

export default router
