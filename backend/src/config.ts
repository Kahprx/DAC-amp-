import dotenv from 'dotenv'

dotenv.config()

export const PORT = process.env.PORT ? Number(process.env.PORT) : 4000
export const JWT_SECRET = process.env.JWT_SECRET || 'changeme'
export const REDIS_URL = process.env.REDIS_URL || 'redis://127.0.0.1:6379'
export const DATABASE_URL = process.env.DATABASE_URL || ''

export default {
  PORT,
  JWT_SECRET,
  REDIS_URL,
  DATABASE_URL
}
