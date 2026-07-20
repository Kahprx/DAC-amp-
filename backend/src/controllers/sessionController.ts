import { Response } from 'express'
import { AuthRequest } from '../middleware/auth'
import prisma from '../prisma'

export const selectHeadphone = async (req: AuthRequest, res: Response) => {
  const { headphoneId } = req.body || {}
  if (!headphoneId) return res.status(400).json({ success: false, error: { code: 'INVALID_PAYLOAD', message: 'headphoneId required' } })
  const device = await prisma.device.findFirst({ where: { userId: req.userId, isConnected: true } })
  if (!device) return res.status(400).json({ success: false, error: { code: 'NO_DEVICE', message: 'No connected device' } })
  const session = await prisma.tuningSession.create({ data: { userId: req.userId!, deviceId: device.id, status: 'ACTIVE' } })
  res.json({ success: true, data: session })
}

export const getCurrentSession = async (req: AuthRequest, res: Response) => {
  const session = await prisma.tuningSession.findFirst({ where: { userId: req.userId, status: 'ACTIVE' }, orderBy: { updatedAt: 'desc' }, include: { device: true } })
  if (!session) return res.json({ success: true, data: null })
  res.json({ success: true, data: { id: session.id, device: session.device ? { id: session.device.id, name: session.device.name } : null, status: session.status } })
}
