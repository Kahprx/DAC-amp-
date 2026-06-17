import { Request, Response } from 'express'
import { selectHeadphoneSchema } from '../validators/headphoneValidators'
import prisma from '../infra/prismaClient'
import { getIO } from '../infra/socket'

export const selectHeadphone = async (req: Request, res: Response) => {
  const body = selectHeadphoneSchema.parse(req.body)
  const userId = req.userId
  if (!userId) return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Not authenticated' } })

  // pick a DAC (in real flow user would have a selected DAC)
  const dac = await prisma.dACDevice.findFirst()
  if (!dac) return res.status(500).json({ success: false, error: { code: 'NO_DAC', message: 'No DAC registered' } })

  const session = await prisma.tuningSession.create({
    data: {
      userId,
      dacId: dac.id,
      headphoneId: body.headphoneId,
      status: 'ACTIVE'
    }
  })

  try {
    const io = getIO()
    io.emit('headphone:selected', { sessionId: session.id, headphoneId: body.headphoneId })
    io.emit('session:updated', { sessionId: session.id })
  } catch (e) {
    // socket may not be initialized in dev
  }

  res.json({ success: true, sessionId: session.id })
}

export const getCurrentSession = async (req: Request, res: Response) => {
  const userId = req.userId
  if (!userId) return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Not authenticated' } })

  const session = await prisma.tuningSession.findFirst({
    where: { userId, status: 'ACTIVE' },
    orderBy: { updatedAt: 'desc' },
    include: { headphone: true, dac: true, preset: true }
  })

  if (!session) return res.json({ success: true, data: null })

  res.json({
    success: true,
    data: {
      dac: { id: session.dac.id, name: session.dac.name, deviceId: session.dac.deviceId },
      headphone: session.headphone ? { id: session.headphone.id, brand: session.headphone.brand, model: session.headphone.model, type: session.headphone.type } : null,
      preset: session.preset ? { id: session.preset.id, name: session.preset.name } : null
    }
  })
}
