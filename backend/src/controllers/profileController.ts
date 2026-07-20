import { Response } from 'express'
import { AuthRequest } from '../middleware/auth'
import prisma from '../prisma'

export const listProfiles = async (req: AuthRequest, res: Response) => {
  const profiles = await prisma.audioProfile.findMany({ where: { userId: req.userId }, include: { eqBands: { orderBy: { bandIndex: 'asc' } }, simpleMode: true }, orderBy: { updatedAt: 'desc' } })
  res.json({ success: true, data: profiles })
}

export const getProfile = async (req: AuthRequest, res: Response) => {
  const profile = await prisma.audioProfile.findFirst({ where: { id: req.params.id, userId: req.userId }, include: { eqBands: { orderBy: { bandIndex: 'asc' } }, simpleMode: true } })
  if (!profile) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Profile not found' } })
  res.json({ success: true, data: profile })
}

export const createProfile = async (req: AuthRequest, res: Response) => {
  const { name, description, type, gain, eqBands, simpleMode } = req.body || {}
  if (!name) return res.status(400).json({ success: false, error: { code: 'INVALID_PAYLOAD', message: 'Name required' } })
  const profile = await prisma.audioProfile.create({
    data: {
      userId: req.userId!, name, description, type: type || 'custom', gain: gain || 0,
      eqBands: { create: (eqBands || defaultBands()).map((b: any, i: number) => ({ frequency: b.frequency, gain: b.gain || 0, q: b.q || 0.7, filterType: b.filterType || 'peak', enabled: b.enabled ?? true, bandIndex: i })) },
      simpleMode: simpleMode ? { create: { bass: simpleMode.bass ?? 50, mid: simpleMode.mid ?? 50, treble: simpleMode.treble ?? 50, width: simpleMode.width ?? 50, clarity: simpleMode.clarity ?? 50, warmth: simpleMode.warmth ?? 50 } } : undefined,
    },
    include: { eqBands: { orderBy: { bandIndex: 'asc' } }, simpleMode: true },
  })
  res.status(201).json({ success: true, data: profile })
}

export const updateProfile = async (req: AuthRequest, res: Response) => {
  const { name, description, type, gain, isActive } = req.body || {}
  const existing = await prisma.audioProfile.findFirst({ where: { id: req.params.id, userId: req.userId } })
  if (!existing) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Profile not found' } })
  if (isActive) await prisma.audioProfile.updateMany({ where: { userId: req.userId }, data: { isActive: false } })
  const profile = await prisma.audioProfile.update({
    where: { id: req.params.id },
    data: { name, description, type, gain, isActive },
    include: { eqBands: { orderBy: { bandIndex: 'asc' } }, simpleMode: true },
  })
  res.json({ success: true, data: profile })
}

export const deleteProfile = async (req: AuthRequest, res: Response) => {
  const existing = await prisma.audioProfile.findFirst({ where: { id: req.params.id, userId: req.userId } })
  if (!existing) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Profile not found' } })
  await prisma.audioProfile.delete({ where: { id: req.params.id } })
  res.json({ success: true, data: { message: 'Profile deleted' } })
}

export const duplicateProfile = async (req: AuthRequest, res: Response) => {
  const original = await prisma.audioProfile.findFirst({ where: { id: req.params.id, userId: req.userId }, include: { eqBands: true, simpleMode: true } })
  if (!original) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Profile not found' } })
  const profile = await prisma.audioProfile.create({
    data: {
      userId: req.userId!, name: `${original.name} (Copy)`, description: original.description, type: original.type, gain: original.gain,
      eqBands: { create: original.eqBands.map(b => ({ frequency: b.frequency, gain: b.gain, q: b.q, filterType: b.filterType, enabled: b.enabled, bandIndex: b.bandIndex })) },
      simpleMode: original.simpleMode ? { create: { bass: original.simpleMode.bass, mid: original.simpleMode.mid, treble: original.simpleMode.treble, width: original.simpleMode.width, clarity: original.simpleMode.clarity, warmth: original.simpleMode.warmth } } : undefined,
    },
    include: { eqBands: { orderBy: { bandIndex: 'asc' } }, simpleMode: true },
  })
  res.status(201).json({ success: true, data: profile })
}

export const setActiveProfile = async (req: AuthRequest, res: Response) => {
  const existing = await prisma.audioProfile.findFirst({ where: { id: req.params.id, userId: req.userId } })
  if (!existing) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Profile not found' } })
  await prisma.audioProfile.updateMany({ where: { userId: req.userId }, data: { isActive: false } })
  const profile = await prisma.audioProfile.update({ where: { id: req.params.id }, data: { isActive: true }, include: { eqBands: { orderBy: { bandIndex: 'asc' } }, simpleMode: true } })
  res.json({ success: true, data: profile })
}

export const importProfile = async (req: AuthRequest, res: Response) => {
  const data = req.body
  if (!data?.name) return res.status(400).json({ success: false, error: { code: 'INVALID_PAYLOAD', message: 'Invalid profile data' } })
  const profile = await prisma.audioProfile.create({
    data: {
      userId: req.userId!, name: data.name, description: data.description, type: data.type || 'imported', gain: data.gain || 0,
      eqBands: { create: (data.eqBands || []).map((b: any, i: number) => ({ frequency: b.frequency, gain: b.gain || 0, q: b.q || 0.7, filterType: b.filterType || 'peak', enabled: b.enabled ?? true, bandIndex: i })) },
    },
    include: { eqBands: { orderBy: { bandIndex: 'asc' } }, simpleMode: true },
  })
  res.status(201).json({ success: true, data: profile })
}

export const exportProfile = async (req: AuthRequest, res: Response) => {
  const profile = await prisma.audioProfile.findFirst({ where: { id: req.params.id, userId: req.userId }, include: { eqBands: { orderBy: { bandIndex: 'asc' } } } })
  if (!profile) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Profile not found' } })
  res.json({ success: true, data: profile })
}

const defaultBands = () => [31, 62, 125, 250, 500, 1000, 2000, 4000, 8000, 16000].map(f => ({ frequency: f, gain: 0, q: 0.7, filterType: 'peak', enabled: true }))
