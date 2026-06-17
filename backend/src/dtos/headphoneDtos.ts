export type HeadphoneListItem = {
  id: string
  brand: string
  model: string
  type: 'WIRED' | 'WIRELESS' | 'IEM'
}

export type HeadphoneProfileDto = {
  profileName: string
  preamp?: number
  gain?: number
}

export type PresetDto = {
  id: string
  name: string
  description?: string | null
}
