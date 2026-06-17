const { execSync } = require('child_process')
const path = require('path')
const cwd = path.resolve(__dirname, '..')

function run(cmd) {
  console.log('> ' + cmd)
  execSync(cmd, { stdio: 'inherit', cwd })
}

(async () => {
  console.log('Running dev setup (best-effort). This will not block `npm run dev` on failures.')
  // Try each step but do not abort the whole process if one step fails. This
  // makes `npm run dev` reliable on Windows where file locks (Prisma query engine)
  // or other transient issues can cause `prisma generate` to fail.
  try {
    try {
      run('npx prisma generate')
    } catch (e) {
      console.warn('prisma generate failed — continuing. Details:', e && e.message ? e.message : e)
    }

    try {
      run('npx prisma db push')
    } catch (e) {
      console.warn('prisma db push failed — continuing. Details:', e && e.message ? e.message : e)
    }

    try {
      run('npm run prisma:seed')
    } catch (e) {
      console.warn('prisma seed failed or skipped. Details:', e && e.message ? e.message : e)
    }

    console.log('\nDev setup completed (warnings may have occurred).')
    process.exit(0)
  } catch (err) {
    console.warn('Dev setup encountered unexpected error, continuing:', err && err.message ? err.message : err)
    process.exit(0)
  }
})()
