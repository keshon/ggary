import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync } from 'node:fs'
import { resolve, join } from 'node:path'

const app = resolve('examples/pilot')
const { stage } = JSON.parse(readFileSync('node_modules/.cache/react-release/latest.json'))
const npm = (cwd, ...args) =>
  execFileSync(process.execPath, [process.env.npm_execpath, ...args], { cwd, encoding: 'utf8' })
mkdirSync(join(app, 'vendor'), { recursive: true })
const files = ['core', 'icons', 'structure', 'theme-ggarry', 'react'].map((name) => {
  const [pack] = JSON.parse(
    npm(join(stage, 'packages', name), 'pack', '--json', '--pack-destination', join(app, 'vendor')),
  )
  return './vendor/' + pack.filename
})
console.log(
  npm(app, 'install', '--workspaces=false', '--prefer-offline', '--no-audit', '--no-fund', ...files),
)
