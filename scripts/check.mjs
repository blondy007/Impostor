import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import pkg from '../package.json' with { type: 'json' }

const mode = process.argv[2]
if (!['Fast', 'Full'].includes(mode)) throw Error('npm run check -- Fast|Full')
const node = readFileSync(new URL('../.node-version', import.meta.url), 'utf8').trim()
const npm = process.env.npm_config_user_agent?.split(' ')[0]
if (process.versions.node !== node || npm !== pkg.packageManager.replace('@', '/'))
  throw Error('Se requiere Node ' + node + ' y ' + pkg.packageManager)

function run(...args) {
  const result = spawnSync(process.execPath, args, { stdio: 'inherit' })
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
}
console.log(mode, node, npm)
run('node_modules/typescript/bin/tsc', '--noEmit')
run('--test', 'tests/config.test.mjs')
if (mode === 'Full') {
  run('node_modules/vite/bin/vite.js', 'build')
  run('tests/browser.mjs')
}
