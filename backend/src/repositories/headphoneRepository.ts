import prisma from '../infra/prismaClient'

export const findHeadphones = async ({ skip = 0, take = 10, type, search }: { skip?: number; take?: number; type?: string; search?: string }) => {
  const where: any = {}
  if (type) where.type = type
  if (search) {
    where.OR = [
      { brand: { contains: search, mode: 'insensitive' } },
      { model: { contains: search, mode: 'insensitive' } }
    ]
  }

  const data = await prisma.headphone.findMany({ where, skip, take, orderBy: { brand: 'asc' } })
  const total = await prisma.headphone.count({ where })
  return { data, total }
}

export const findHeadphoneById = async (id: string) => {
  return prisma.headphone.findUnique({ where: { id }, include: { profiles: true, presets: true } })
}

export const findFeatured = async (limit = 6) => {
  return prisma.headphone.findMany({ take: limit, orderBy: { createdAt: 'desc' } })
}

export const findProfileByHeadphoneId = async (headphoneId: string) => {
  return prisma.headphoneProfile.findFirst({ where: { headphoneId }, orderBy: { createdAt: 'desc' } })
}

export const findPresetsByHeadphoneId = async (headphoneId: string) => {
  return prisma.preset.findMany({ where: { headphoneId } })
}
