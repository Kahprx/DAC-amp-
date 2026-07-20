import { Response } from 'express'
import { AuthRequest } from '../middleware/auth'
import prisma from '../prisma'

export const listItems = async (req: AuthRequest, res: Response) => {
  const { type } = req.query
  const filter: any = { active: true }
  if (type && type !== 'all') filter.type = type as string
  const items = await prisma.marketplaceItem.findMany({ where: filter, orderBy: { sales: 'desc' } })
  res.json({ success: true, data: items })
}

export const getItem = async (req: AuthRequest, res: Response) => {
  const item = await prisma.marketplaceItem.findUnique({ where: { id: req.params.id } })
  if (!item) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Item not found' } })
  res.json({ success: true, data: item })
}

export const purchaseItem = async (req: AuthRequest, res: Response) => {
  const item = await prisma.marketplaceItem.findUnique({ where: { id: req.params.id } })
  if (!item) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Item not found' } })
  const existing = await prisma.purchase.findUnique({ where: { userId_itemId: { userId: req.userId!, itemId: req.params.id } } })
  if (existing) return res.status(409).json({ success: false, error: { code: 'ALREADY_PURCHASED', message: 'Already purchased' } })
  await prisma.purchase.create({ data: { userId: req.userId!, itemId: req.params.id, price: item.price } })
  await prisma.marketplaceItem.update({ where: { id: req.params.id }, data: { sales: { increment: 1 } } })
  res.status(201).json({ success: true, data: { message: 'Purchased successfully', item } })
}

export const getUserPurchases = async (req: AuthRequest, res: Response) => {
  const purchases = await prisma.purchase.findMany({ where: { userId: req.userId }, include: { item: true }, orderBy: { createdAt: 'desc' } })
  res.json({ success: true, data: purchases })
}
