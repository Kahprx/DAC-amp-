import { Response } from 'express'
import { AuthRequest } from '../middleware/auth'
import prisma from '../prisma'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { JWT_SECRET } from '../config'

function signToken(userId: string, role: string) {
  return jwt.sign({ userId, role }, JWT_SECRET, { expiresIn: '7d' })
}

export const login = async (req: AuthRequest, res: Response) => {
  const { email, password } = req.body || {}
  if (!email || !password) return res.status(400).json({ success: false, error: { code: 'INVALID_PAYLOAD', message: 'Email and password required' } })
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user || !user.passwordHash) return res.status(401).json({ success: false, error: { code: 'INVALID_CREDENTIALS', message: 'Invalid credentials' } })
  const ok = await bcrypt.compare(password, user.passwordHash)
  if (!ok) return res.status(401).json({ success: false, error: { code: 'INVALID_CREDENTIALS', message: 'Invalid credentials' } })
  const token = signToken(user.id, user.role)
  res.json({ success: true, data: { token, user: { id: user.id, name: user.name, email: user.email, avatar: user.avatar } } })
}

export const register = async (req: AuthRequest, res: Response) => {
  const { name, email, password } = req.body || {}
  if (!name || !email || !password) return res.status(400).json({ success: false, error: { code: 'INVALID_PAYLOAD', message: 'Name, email and password required' } })
  const exists = await prisma.user.findUnique({ where: { email } })
  if (exists) return res.status(409).json({ success: false, error: { code: 'EMAIL_EXISTS', message: 'Email already registered' } })
  const passwordHash = await bcrypt.hash(password, 10)
  const user = await prisma.user.create({ data: { name, email, passwordHash } })
  await prisma.deviceSettings.create({ data: { userId: user.id } })
  const token = signToken(user.id, user.role)
  res.status(201).json({ success: true, data: { token, user: { id: user.id, name: user.name, email: user.email, avatar: user.avatar } } })
}

export const googleAuth = async (req: AuthRequest, res: Response) => {
  const { email, name, googleId } = req.body || {}
  if (!email || !googleId) return res.status(400).json({ success: false, error: { code: 'INVALID_PAYLOAD', message: 'Email and googleId required' } })
  let user = await prisma.user.findUnique({ where: { googleId } })
  if (!user) user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    user = await prisma.user.create({ data: { name: name || 'Google User', email, googleId } })
    await prisma.deviceSettings.create({ data: { userId: user.id } })
  } else if (!user.googleId) {
    user = await prisma.user.update({ where: { id: user.id }, data: { googleId } })
  }
  const token = signToken(user.id, user.role)
  res.json({ success: true, data: { token, user: { id: user.id, name: user.name, email: user.email, avatar: user.avatar } } })
}

export const appleAuth = async (req: AuthRequest, res: Response) => {
  const { email, name, appleId } = req.body || {}
  if (!appleId) return res.status(400).json({ success: false, error: { code: 'INVALID_PAYLOAD', message: 'appleId required' } })
  let user = await prisma.user.findUnique({ where: { appleId } })
  if (!user && email) user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    user = await prisma.user.create({ data: { name: name || 'Apple User', email: email || `apple_${appleId}@private.apple.com`, appleId } })
    await prisma.deviceSettings.create({ data: { userId: user.id } })
  } else if (!user.appleId) {
    user = await prisma.user.update({ where: { id: user.id }, data: { appleId } })
  }
  const token = signToken(user.id, user.role)
  res.json({ success: true, data: { token, user: { id: user.id, name: user.name, email: user.email, avatar: user.avatar } } })
}

export const forgotPassword = async (_req: AuthRequest, res: Response) => {
  res.json({ success: true, data: { message: 'If the email exists, a reset link has been sent.' } })
}

export const me = async (req: AuthRequest, res: Response) => {
  const user = await prisma.user.findUnique({ where: { id: req.userId }, select: { id: true, name: true, email: true, avatar: true, role: true } })
  if (!user) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'User not found' } })
  res.json({ success: true, data: user })
}
