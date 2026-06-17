import prisma from '../infra/prismaClient'

export const findUserByEmail = async (email: string) => {
  return prisma.user.findUnique({ where: { email } })
}

export const findUserById = async (id: string) => {
  return prisma.user.findUnique({ where: { id } })
}
