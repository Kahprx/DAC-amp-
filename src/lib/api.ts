export const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api'

export async function getHeadphones() {
  const res = await fetch(`${API_BASE}/headphones`)
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function getFeaturedHeadphones() {
  const res = await fetch(`${API_BASE}/headphones/featured`)
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}
