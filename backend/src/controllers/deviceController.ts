import { Response } from 'express'
import { AuthRequest } from '../middleware/auth'
import prisma from '../prisma'

export const registerDevice = async (req: AuthRequest, res: Response) => {
  const { deviceId, name, productName, vendorId, productId, serialNumber, transport } = req.body || {}
  if (!deviceId || !name) return res.status(400).json({ success: false, error: { code: 'INVALID_PAYLOAD', message: 'deviceId and name required' } })
  const device = await prisma.device.upsert({
    where: { deviceId },
    create: { deviceId, name, productName, vendorId, productId, serialNumber, transport: transport || 'webusb', userId: req.userId, isConnected: true },
    update: { name, productName, vendorId, productId, serialNumber, transport, userId: req.userId, isConnected: true },
  })
  res.json({ success: true, data: device })
}

export const getDevice = async (req: AuthRequest, res: Response) => {
  const device = await prisma.device.findFirst({ where: { userId: req.userId, isConnected: true } })
  res.json({ success: true, data: device })
}

export const updateDevice = async (req: AuthRequest, res: Response) => {
  const { sampleRate, bitDepth, outputGain, temperature, cpuUsage, firmwareVersion } = req.body || {}
  const device = await prisma.device.findFirst({ where: { userId: req.userId, isConnected: true } })
  if (!device) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'No connected device' } })
  const updated = await prisma.device.update({ where: { id: device.id }, data: { sampleRate, bitDepth, outputGain, temperature, cpuUsage, firmwareVersion } })
  res.json({ success: true, data: updated })
}

export const disconnectDevice = async (req: AuthRequest, res: Response) => {
  await prisma.device.updateMany({ where: { userId: req.userId, isConnected: true }, data: { isConnected: false } })
  res.json({ success: true, data: { message: 'Device disconnected' } })
}

export const getDeviceSettings = async (req: AuthRequest, res: Response) => {
  let settings = await prisma.deviceSettings.findUnique({ where: { userId: req.userId! } })
  if (!settings) {
    settings = await prisma.deviceSettings.create({ data: { userId: req.userId! } })
  }
  res.json({ success: true, data: settings })
}

export const updateDeviceSettings = async (req: AuthRequest, res: Response) => {
  const { outputMode, gainMode, filterPreset, sampleRate, bitDepth, bufferSize, cloudSync } = req.body || {}
  const settings = await prisma.deviceSettings.upsert({
    where: { userId: req.userId! },
    create: { userId: req.userId!, outputMode, gainMode, filterPreset, sampleRate, bitDepth, bufferSize, cloudSync },
    update: { outputMode, gainMode, filterPreset, sampleRate, bitDepth, bufferSize, cloudSync },
  })
  res.json({ success: true, data: settings })
}
