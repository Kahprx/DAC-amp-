// Use a safe in-memory cache implementation by default to avoid runtime crashes
// in environments where Redis is not installed or accessible. This keeps the
// application stable for development and simple server deployments.

type RedisLike = {
	get(key: string): Promise<string | null>
	set(key: string, value: string, mode?: string, duration?: number): Promise<string | null>
	del(key: string): Promise<number>
}

const map = new Map<string, { value: string; expiresAt?: number }>()

const client: RedisLike = {
	get: async (key: string) => {
		const entry = map.get(key)
		if (!entry) return null
		if (entry.expiresAt && Date.now() > entry.expiresAt) {
			map.delete(key)
			return null
		}
		return entry.value
	},
	set: async (key: string, value: string, mode?: string, duration?: number) => {
		let expiresAt: number | undefined
		if (mode === 'EX' && typeof duration === 'number') {
			expiresAt = Date.now() + duration * 1000
		}
		map.set(key, { value, expiresAt })
		return 'OK'
	},
	del: async (key: string) => (map.delete(key) ? 1 : 0)
}

export default client
