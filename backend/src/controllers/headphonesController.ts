import { Request, Response } from 'express'
import { AuthRequest } from '../middleware/auth'
import prisma from '../prisma'

export const listHeadphones = async (_req: Request, res: Response) => {
  const headphones = await prisma.headphone.findMany({ orderBy: { brand: 'asc' } })
  res.json({ success: true, data: headphones })
}

export const getFeatured = async (_req: Request, res: Response) => {
  const all = await prisma.headphone.findMany({ orderBy: { model: 'asc' }, take: 8 })
  res.json({ success: true, data: all })
}

export const getHeadphone = async (req: Request, res: Response) => {
  const headphone = await prisma.headphone.findUnique({ where: { id: req.params.id }, include: { profiles: true, presets: true } })
  if (!headphone) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Headphone not found' } })
  res.json({ success: true, data: headphone })
}

export const getProfile = async (req: Request, res: Response) => {
  const headphone = await prisma.headphone.findUnique({ where: { id: req.params.id } })
  if (!headphone) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Headphone not found' } })
  const profile = await prisma.headphoneProfile.findFirst({ where: { headphoneId: req.params.id } })
  res.json({ success: true, data: profile })
}

export const getPresets = async (req: Request, res: Response) => {
  const presets = await prisma.preset.findMany({ where: { headphoneId: req.params.id } })
  res.json({ success: true, data: presets })
}
