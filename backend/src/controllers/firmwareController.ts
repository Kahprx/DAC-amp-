import { Response } from 'express'
import { AuthRequest } from '../middleware/auth'
import prisma from '../prisma'

export const checkFirmware = async (_req: AuthRequest, res: Response) => {
  const latest = await prisma.firmwareVersion.findFirst({ orderBy: { releaseDate: 'desc' } })
  res.json({ success: true, data: { current: 'v1.0.0', latest: latest || null, hasUpdate: !!latest } })
}

export const getFirmwareHistory = async (_req: AuthRequest, res: Response) => {
  const versions = await prisma.firmwareVersion.findMany({ orderBy: { releaseDate: 'desc' } })
  res.json({ success: true, data: versions })
}

export const startUpdate = async (req: AuthRequest, res: Response) => {
  const { deviceId, toVersion } = req.body || {}
  const device = await prisma.device.findFirst({ where: { id: deviceId, userId: req.userId } })
  if (!device) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Device not found' } })
  const update = await prisma.firmwareUpdate.create({ data: { deviceId, fromVersion: device.firmwareVersion || 'v1.0.0', toVersion: toVersion || 'v1.1.0', status: 'downloading', progress: 0 } })
  res.json({ success: true, data: update })
}

export const updateProgress = async (req: AuthRequest, res: Response) => {
  const { id, status, progress } = req.body || {}
  const data: any = {}
  if (status) data.status = status
  if (progress !== undefined) data.progress = progress
  if (status === 'completed') data.completedAt = new Date()
  const update = await prisma.firmwareUpdate.update({ where: { id }, data })
  res.json({ success: true, data: update })
}
