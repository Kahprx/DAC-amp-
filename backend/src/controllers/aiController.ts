import { Response } from 'express'
import { AuthRequest } from '../middleware/auth'
import prisma from '../prisma'

const AI_RESPONSES: Record<string, string> = {
  hd660s: "Based on the HD 660S frequency response, I recommend a gentle 2-3 dB boost around 2-4 kHz for presence, and a slight 1-2 dB cut at 500 Hz to reduce mid-bass bloom.",
  gaming: "For gaming, enhance footsteps by boosting 1-2 kHz by 3 dB, and increase spatial awareness with a 4-6 kHz shelf boost of 2 dB. Cut sub-bass below 40 Hz.",
  vocal: "Vocal harshness typically lives around 2-4 kHz. Apply a -3 dB cut with a wide Q (~1.0) centered at 3.2 kHz. You may also soften 6-8 kHz by -1.5 dB.",
  bass: "For bass boost, add a +4 dB low-shelf at 80 Hz with Q 0.7, and a +2 dB peak at 40 Hz for sub-bass impact. Cut 300-500 Hz by -1.5 dB.",
  studio: "Studio calibration should aim for neutrality. Measure your monitors' frequency response and apply inverse EQ cuts (not boosts) where possible.",
  eq: "A parametric EQ allows you to adjust specific frequency bands with three parameters: Frequency (which Hz), Gain (dB boost/cut), and Q (bandwidth width).",
};

function getAIResponse(message: string): string {
  const lower = message.toLowerCase()
  for (const [key, response] of Object.entries(AI_RESPONSES)) {
    if (lower.includes(key)) return response
  }
  return "I can help you optimize your audio setup! Try asking about EQ settings, device recommendations, or audio terminology like 'optimize for HD660S', 'create gaming profile', or 'what is a parametric EQ'."
}

export const sendMessage = async (req: AuthRequest, res: Response) => {
  const { message } = req.body || {}
  if (!message) return res.status(400).json({ success: false, error: { code: 'INVALID_PAYLOAD', message: 'Message required' } })
  await prisma.chatMessage.create({ data: { userId: req.userId!, role: 'user', content: message } })
  const response = getAIResponse(message)
  await prisma.chatMessage.create({ data: { userId: req.userId!, role: 'assistant', content: response } })
  res.json({ success: true, data: { role: 'assistant', content: response } })
}

export const getHistory = async (req: AuthRequest, res: Response) => {
  const messages = await prisma.chatMessage.findMany({ where: { userId: req.userId }, orderBy: { createdAt: 'asc' }, take: 50 })
  res.json({ success: true, data: messages })
}

export const clearHistory = async (req: AuthRequest, res: Response) => {
  await prisma.chatMessage.deleteMany({ where: { userId: req.userId } })
  res.json({ success: true, data: { message: 'History cleared' } })
}
