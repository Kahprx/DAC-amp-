import * as repo from '../repositories/headphoneRepository'
import { setCached, getCached } from '../utils/cache'

export const listHeadphones = async (opts: { page?: number; limit?: number; type?: string; search?: string }) => {
  const page = opts.page || 1
  const limit = opts.limit || 10
  const skip = (page - 1) * limit

  const cacheKey = `headphones:list:${opts.search || ''}:${opts.type || 'ALL'}:${page}:${limit}`
  const cached = await getCached(cacheKey)
  if (cached) return cached

  const result = await repo.findHeadphones({ skip, take: limit, type: opts.type, search: opts.search })
  const payload = { items: result.data.map((d) => ({ id: d.id, brand: d.brand, model: d.model, type: d.type })), total: result.total }
  await setCached(cacheKey, payload)
  return payload
}

export const getHeadphone = async (id: string) => {
  const cacheKey = `headphones:details:${id}`
  const cached = await getCached(cacheKey)
  if (cached) return cached

  const hp = await repo.findHeadphoneById(id)
  if (!hp) return null
  const payload = { id: hp.id, brand: hp.brand, model: hp.model, type: hp.type }
  await setCached(cacheKey, payload)
  return payload
}

export const getProfile = async (id: string) => {
  const cacheKey = `headphones:profiles:${id}`
  const cached = await getCached(cacheKey)
  if (cached) return cached

  const profile = await repo.findProfileByHeadphoneId(id)
  if (!profile) return null
  const payload = { profileName: profile.profileName, preamp: profile.preamp, gain: profile.gain }
  await setCached(cacheKey, payload)
  return payload
}

export const getFeatured = async () => {
  const cacheKey = `headphones:featured`
  const cached = await getCached(cacheKey)
  if (cached) return cached

  const items = await repo.findFeatured(6)
  const payload = items.map((i) => ({ id: i.id, brand: i.brand, model: i.model, type: i.type }))
  await setCached(cacheKey, payload)
  return payload
}

export const getPresets = async (headphoneId: string) => {
  const presets = await repo.findPresetsByHeadphoneId(headphoneId)
  return presets.map((p) => ({ id: p.id, name: p.name, description: p.description }))
}
