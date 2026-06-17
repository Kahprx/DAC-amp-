import Fuse from 'fuse.js'
import prisma from '../infra/prismaClient'

type SearchOpts = {
  search?: string
  type?: 'WIRED' | 'WIRELESS' | 'IEM'
  page?: number
  limit?: number
}

export const searchHeadphones = async (opts: SearchOpts) => {
  const page = opts.page || 1
  const limit = opts.limit || 10
  const skip = (page - 1) * limit

  const where: any = {}
  if (opts.type) where.type = opts.type

  // fetch a reasonable slice for fuzzy searching; for large datasets this should be improved
  const list = await prisma.headphone.findMany({ where, orderBy: { brand: 'asc' } })

  if (!opts.search) {
    const total = list.length
    const items = list.slice(skip, skip + limit).map((d) => ({ id: d.id, brand: d.brand, model: d.model, type: d.type }))
    return { items, total }
  }

  // Fuse.js fuzzy search across brand and model
  const fuse = new Fuse(list, { keys: ['brand', 'model'], threshold: 0.4 })
  const results = fuse.search(opts.search || '')
  const mapped = results.map((r) => r.item)
  const total = mapped.length
  const items = mapped.slice(skip, skip + limit).map((d) => ({ id: d.id, brand: d.brand, model: d.model, type: d.type }))
  return { items, total }
}
