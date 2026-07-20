import { Response } from 'express'
import { AuthRequest } from '../middleware/auth'
import prisma from '../prisma'

export const getEqBands = async (req: AuthRequest, res: Response) => {
  const profile = await prisma.audioProfile.findFirst({ where: { id: req.params.profileId, userId: req.userId }, include: { eqBands: { orderBy: { bandIndex: 'asc' } } } })
  if (!profile) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Profile not found' } })
  res.json({ success: true, data: profile.eqBands })
}

export const updateEqBands = async (req: AuthRequest, res: Response) => {
  const { bands, globalGain } = req.body || {}
  const profile = await prisma.audioProfile.findFirst({ where: { id: req.params.profileId, userId: req.userId } })
  if (!profile) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Profile not found' } })
  if (globalGain !== undefined) await prisma.audioProfile.update({ where: { id: req.params.profileId }, data: { gain: globalGain } })
  if (bands) {
    await prisma.eqBand.deleteMany({ where: { profileId: req.params.profileId } })
    for (const b of bands.map((b: any, i: number) => ({ profileId: req.params.profileId, frequency: b.frequency, gain: b.gain || 0, q: b.q || 0.7, filterType: b.filterType || 'peak', enabled: b.enabled ?? true, bandIndex: i }))) {
      await prisma.eqBand.create({ data: b })
    }
  }
  const updated = await prisma.eqBand.findMany({ where: { profileId: req.params.profileId }, orderBy: { bandIndex: 'asc' } })
  res.json({ success: true, data: { bands: updated, globalGain: globalGain ?? profile.gain } })
}

export const resetEq = async (req: AuthRequest, res: Response) => {
  const profile = await prisma.audioProfile.findFirst({ where: { id: req.params.profileId, userId: req.userId } })
  if (!profile) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Profile not found' } })
  await prisma.eqBand.deleteMany({ where: { profileId: req.params.profileId } })
  await prisma.audioProfile.update({ where: { id: req.params.profileId }, data: { gain: 0 } })
  const defaults = [31, 62, 125, 250, 500, 1000, 2000, 4000, 8000, 16000].map((f, i) => ({ profileId: req.params.profileId, frequency: f, gain: 0, q: 0.7, filterType: 'peak', enabled: true, bandIndex: i }))
  for (const b of defaults) { await prisma.eqBand.create({ data: b }) }
  const bands = await prisma.eqBand.findMany({ where: { profileId: req.params.profileId }, orderBy: { bandIndex: 'asc' } })
  res.json({ success: true, data: { bands, globalGain: 0 } })
}
