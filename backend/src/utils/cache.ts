import redis from '../infra/redisClient'

const TTL_SECONDS = 60 * 30 // 30 minutes

export async function getCached<T>(key: string): Promise<T | null> {
  const raw = await redis.get(key)
  if (!raw) return null
  try {
    return JSON.parse(raw) as T
  } catch (e) {
    return null
  }
}

export async function setCached(key: string, value: unknown, ttlSeconds = TTL_SECONDS) {
  await redis.set(key, JSON.stringify(value), 'EX', ttlSeconds)
}

export async function delCached(key: string) {
  await redis.del(key)
}
