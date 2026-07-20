import { Response } from 'express'
import { AuthRequest } from '../middleware/auth'
import prisma from '../prisma'

export const getSettings = async (req: AuthRequest, res: Response) => {
  let settings = await prisma.deviceSettings.findUnique({ where: { userId: req.userId! } })
  if (!settings) {
    settings = await prisma.deviceSettings.create({ data: { userId: req.userId! } })
  }
  res.json({ success: true, data: settings })
}

export const updateSettings = async (req: AuthRequest, res: Response) => {
  const { outputMode, gainMode, filterPreset, sampleRate, bitDepth, bufferSize, cloudSync } = req.body || {}
  const settings = await prisma.deviceSettings.upsert({
    where: { userId: req.userId! },
    create: { userId: req.userId!, outputMode, gainMode, filterPreset, sampleRate, bitDepth, bufferSize, cloudSync },
    update: { outputMode, gainMode, filterPreset, sampleRate, bitDepth, bufferSize, cloudSync },
  })
  res.json({ success: true, data: settings })
}
