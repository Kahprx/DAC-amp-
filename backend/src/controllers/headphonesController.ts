import { Request, Response } from 'express'
import * as svc from '../services/headphoneService'
import * as searchSvc from '../services/headphoneSearchService'
import { searchQuerySchema, idParamSchema } from '../validators/headphoneValidators'

export const listHeadphones = async (req: Request, res: Response) => {
  const parsed = searchQuerySchema.parse(req.query)
  const raw = parsed.search ? await searchSvc.searchHeadphones(parsed as any) : await svc.listHeadphones(parsed as any)
  const result = raw as { items: Array<{ id: string; brand: string; model: string; type: string }>; total: number }
  res.json({ success: true, data: result.items, meta: { total: result.total } })
}

export const getHeadphone = async (req: Request, res: Response) => {
  const { id } = idParamSchema.parse(req.params)
  const hp = await svc.getHeadphone(id)
  if (!hp) return res.status(404).json({ success: false, error: { code: 'HEADPHONE_NOT_FOUND', message: 'Headphone not found' } })
  res.json({ success: true, data: hp })
}

export const getProfile = async (req: Request, res: Response) => {
  const { id } = idParamSchema.parse(req.params)
  const profile = await svc.getProfile(id)
  if (!profile) return res.status(404).json({ success: false, error: { code: 'PROFILE_NOT_FOUND', message: 'Profile not found' } })
  res.json({ success: true, data: profile })
}

export const getFeatured = async (_req: Request, res: Response) => {
  const items = await svc.getFeatured()
  res.json({ success: true, data: items })
}

export const getPresets = async (req: Request, res: Response) => {
  const { id } = idParamSchema.parse(req.params)
  const presets = await svc.getPresets(id)
  res.json({ success: true, data: presets })
}
