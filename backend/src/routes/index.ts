import { Router } from 'express'
import auth from './auth'
import profiles from './profiles'
import eq from './eq'
import simpleMode from './simple-mode'
import device from './device'
import firmware from './firmware'
import community from './community'
import marketplace from './marketplace'
import ai from './ai'
import settings from './settings'
import headphones from './headphones'
import session from './session'

const router = Router()

router.use('/auth', auth)
router.use('/profiles', profiles)
router.use('/eq', eq)
router.use('/simple-mode', simpleMode)
router.use('/device', device)
router.use('/firmware', firmware)
router.use('/community', community)
router.use('/marketplace', marketplace)
router.use('/ai', ai)
router.use('/settings', settings)
router.use('/headphones', headphones)
router.use('/session', session)

export default router
