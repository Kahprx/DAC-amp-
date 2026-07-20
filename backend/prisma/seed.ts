import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Clean existing data
  await prisma.chatMessage.deleteMany()
  await prisma.purchase.deleteMany()
  await prisma.like.deleteMany()
  await prisma.comment.deleteMany()
  await prisma.communityPost.deleteMany()
  await prisma.firmwareUpdate.deleteMany()
  await prisma.eqBand.deleteMany()
  await prisma.simpleMode.deleteMany()
  await prisma.audioProfile.deleteMany()
  await prisma.deviceSettings.deleteMany()
  await prisma.device.deleteMany()
  await prisma.tuningSession.deleteMany()
  await prisma.firmwareVersion.deleteMany()
  await prisma.marketplaceItem.deleteMany()
  await prisma.notification.deleteMany()
  await prisma.user.deleteMany()

  // Users
  const passwordHash = await bcrypt.hash('demo123', 10)
  const user = await prisma.user.create({
    data: { name: 'kaqua', email: 'demo@dacstudio.app', passwordHash, role: 'user' },
  })
  await prisma.user.create({
    data: { name: 'AudioPhilePro', email: 'pro@example.com', passwordHash, role: 'user' },
  })

  // Device Settings
  await prisma.deviceSettings.create({ data: { userId: user.id } })

  // Audio Profiles with EQ bands
  const flatBands = [31, 62, 125, 250, 500, 1000, 2000, 4000, 8000, 16000]
  const bassBands = [4, 3, 2, 0, -1, -1, 0, 0, 1, 1]
  const vocalBands = [0, 0, -1, -1, 2, 2, 2, 1, 0, 0]

  const flatProfile = await prisma.audioProfile.create({
    data: { userId: user.id, name: 'Flat', description: 'Neutral reference profile', type: 'studio', gain: 0, isActive: true,
      eqBands: { create: flatBands.map((f, i) => ({ frequency: f, gain: 0, q: 0.7, filterType: 'peak', enabled: true, bandIndex: i })) },
      simpleMode: { create: { bass: 50, mid: 50, treble: 50, width: 50, clarity: 50, warmth: 50 } },
    },
  })

  await prisma.audioProfile.create({
    data: { userId: user.id, name: 'Bass Boost', description: 'Enhanced low-end response', type: 'bass', gain: 0,
      eqBands: { create: flatBands.map((f, i) => ({ frequency: f, gain: bassBands[i], q: 0.7, filterType: i < 3 ? 'lowshelf' : 'peak', enabled: true, bandIndex: i })) },
      simpleMode: { create: { bass: 80, mid: 45, treble: 50, width: 50, clarity: 50, warmth: 60 } },
    },
  })

  await prisma.audioProfile.create({
    data: { userId: user.id, name: 'Vocal', description: 'Enhanced vocal presence', type: 'vocal', gain: 0,
      eqBands: { create: flatBands.map((f, i) => ({ frequency: f, gain: vocalBands[i], q: 0.7, filterType: i >= 4 && i <= 7 ? 'peak' : 'highshelf', enabled: true, bandIndex: i })) },
      simpleMode: { create: { bass: 40, mid: 65, treble: 55, width: 50, clarity: 70, warmth: 45 } },
    },
  })

  // Firmware versions
  for (const fw of [
    { version: 'v1.1.0', description: 'Improved DSP engine, new filter types, bug fixes', releaseDate: new Date('2024-12-15'), fileUrl: 'https://firmware.dacstudio.app/v1.1.0.bin', size: 24576, mandatory: false },
    { version: 'v1.0.0', description: 'Initial release', releaseDate: new Date('2024-12-01'), fileUrl: 'https://firmware.dacstudio.app/v1.0.0.bin', size: 22528, mandatory: false },
  ]) { await prisma.firmwareVersion.create({ data: fw }) }

  // Marketplace items
  for (const item of [
    { name: 'Studio Reference EQ', author: 'AudioPhilePro', price: 4.99, type: 'EQ Preset', rating: 4.8, sales: 234, active: true },
    { name: 'Bass Punch Pack', author: 'BassLab', price: 2.99, type: 'Audio Pack', rating: 4.6, sales: 189, active: true },
    { name: 'Neon Pulse Visualizer', author: 'VisualMaster', price: 1.99, type: 'Theme', rating: 4.9, sales: 312, active: true },
    { name: 'HD 600 Tuning Pack', author: 'SennHeiserFan', price: 0, type: 'EQ Preset', rating: 4.7, sales: 567, active: true },
    { name: 'DSP Config Pro', author: 'DSPEngineer', price: 9.99, type: 'DSP Config', rating: 4.5, sales: 78, active: true },
    { name: 'Galaxy Shader Pack', author: 'ShaderArtist', price: 3.49, type: 'Shader', rating: 4.4, sales: 145, active: true },
    { name: 'Vocal Clarity EQ', author: 'StudioPro', price: 2.49, type: 'EQ Preset', rating: 4.3, sales: 98, active: true },
    { name: 'Retro Wave Theme', author: 'NeonDreams', price: 1.49, type: 'Theme', rating: 4.2, sales: 201, active: true },
  ]) { await prisma.marketplaceItem.create({ data: item }) }

  // Community posts
  for (const post of [
    { userId: user.id, title: 'My HD660S EQ Settings', content: 'After months of tuning, I have finally found the perfect EQ curve for the Sennheiser HD 660S. Try this profile!', tags: 'EQ,Sennheiser', likesCount: 24, commentsCount: 8 },
    { userId: user.id, title: 'Best DAC under $200?', content: 'Looking for recommendations. Currently considering the EPZ TS01 and Qudelix 5K. Any thoughts?', tags: 'Discussion,DAC', likesCount: 15, commentsCount: 23 },
    { userId: user.id, title: 'Studio Monitor Calibration Guide', content: 'Step-by-step guide on calibrating your studio monitors using DAC Studio\'s parametric EQ.', tags: 'Tutorial,Studio', likesCount: 42, commentsCount: 12 },
  ]) { await prisma.communityPost.create({ data: post }) }

  // Notifications
  for (const notif of [
    { userId: user.id, type: 'firmware', title: 'Firmware Update Available', message: 'v1.1.0 is ready to install', read: false },
    { userId: user.id, type: 'community', title: 'New reply to your post', message: 'AudioPhilePro commented on your post', read: false },
    { userId: user.id, type: 'marketplace', title: 'Purchase confirmed', message: 'Studio Reference EQ purchased successfully', read: true },
  ]) { await prisma.notification.create({ data: notif }) }

  console.log('Seed completed successfully!')
  console.log(`  Demo account: demo@dacstudio.app / demo123`)
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())
