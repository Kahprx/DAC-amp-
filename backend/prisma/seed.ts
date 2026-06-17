import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  const passwordHash = await bcrypt.hash('password123', 10)

  const user = await prisma.user.upsert({
    where: { email: 'demo@local' },
    update: {},
    create: {
      email: 'demo@local',
      passwordHash,
      role: 'user'
    }
  })

  await prisma.dACDevice.upsert({
    where: { deviceId: 'dac_demo_001' },
    update: {},
    create: {
      deviceId: 'dac_demo_001',
      name: 'Demo DAC',
      manufacturer: 'DemoCorp',
      firmwareVersion: '1.0.0',
      status: 'connected'
    }
  })

  const headphones = [
    { brand: 'Sony', model: 'WH-1000XM5', type: 'WIRELESS' },
    { brand: 'Sennheiser', model: 'HD650', type: 'WIRED' },
    { brand: 'Beyerdynamic', model: 'DT990 Pro', type: 'WIRED' },
    { brand: 'Audio-Technica', model: 'ATH-M50x', type: 'WIRED' },
    { brand: 'HiFiMAN', model: 'Sundara', type: 'WIRED' },
    { brand: 'Apple', model: 'AirPods Max', type: 'WIRELESS' },
    { brand: 'Bose', model: 'QuietComfort 45', type: 'WIRELESS' },
    { brand: 'Moondrop', model: 'Aria', type: 'IEM' },
    { brand: 'Final Audio', model: 'E3000', type: 'IEM' },
    { brand: 'KZ', model: 'ZSN Pro X', type: 'IEM' },
    { brand: 'Nothing', model: 'Ear (2)', type: 'WIRELESS' },
    { brand: 'AKG', model: 'K702', type: 'WIRED' }
  ]

  for (const hp of headphones) {
    const exists = await prisma.headphone.findFirst({ where: { brand: hp.brand, model: hp.model } })
    if (!exists) {
      await prisma.headphone.create({
        data: {
          brand: hp.brand,
          model: hp.model,
          type: hp.type as any,
          profiles: {
            create: {
              profileName: 'Default',
              preamp: -3.0,
              gain: 0.0
            }
          },
          presets: {
            create: [
              { name: 'Music', description: 'Default music preset' },
              { name: 'Gaming', description: 'Enhanced bass and clarity' }
            ]
          }
        }
      })
    }
  }

  console.log('Seed completed')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
