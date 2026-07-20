import { Response } from 'express'
import { AuthRequest } from '../middleware/auth'
import prisma from '../prisma'

export const getSimpleMode = async (req: AuthRequest, res: Response) => {
  const profile = await prisma.audioProfile.findFirst({ where: { id: req.params.profileId, userId: req.userId }, include: { simpleMode: true } })
  if (!profile) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Profile not found' } })
  res.json({ success: true, data: profile.simpleMode || { bass: 50, mid: 50, treble: 50, width: 50, clarity: 50, warmth: 50 } })
}

export const updateSimpleMode = async (req: AuthRequest, res: Response) => {
  const { bass, mid, treble, width, clarity, warmth } = req.body || {}
  const profile = await prisma.audioProfile.findFirst({ where: { id: req.params.profileId, userId: req.userId } })
  if (!profile) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Profile not found' } })
  const simpleMode = await prisma.simpleMode.upsert({
    where: { profileId: req.params.profileId },
    create: { profileId: req.params.profileId, bass: bass ?? 50, mid: mid ?? 50, treble: treble ?? 50, width: width ?? 50, clarity: clarity ?? 50, warmth: warmth ?? 50 },
    update: { bass, mid, treble, width, clarity, warmth },
  })
  res.json({ success: true, data: simpleMode })
}
