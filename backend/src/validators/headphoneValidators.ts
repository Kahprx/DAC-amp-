import { z } from 'zod'

export const searchQuerySchema = z.object({
  search: z.string().optional(),
  type: z.enum(['WIRED', 'WIRELESS', 'IEM']).optional(),
  page: z.preprocess((v) => Number(v), z.number().int().positive().default(1)).optional(),
  limit: z.preprocess((v) => Number(v), z.number().int().positive().default(10)).optional()
})

export const idParamSchema = z.object({ id: z.string().min(1) })

export const selectHeadphoneSchema = z.object({ headphoneId: z.string().min(1) })
