#!/usr/bin/env node
/**
 * Pack workbuddy/tracescope-connector into an upload zip.
 *
 *   node scripts/pack-workbuddy-connector.mjs
 */
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'

const __dirname = dirname(fileURLToPath(import.meta.url))
const repoRoot = join(__dirname, '..')
const pkgDir = join(repoRoot, 'workbuddy', 'tracescope-connector')
const distDir = join(repoRoot, 'workbuddy', 'dist')

if (!existsSync(pkgDir)) {
  console.error(`missing: ${pkgDir}`)
  process.exit(1)
}

const meta = JSON.parse(readFileSync(join(pkgDir, 'connector-meta.json'), 'utf8'))
const version = meta.version || '0.0.0'
const folderName = 'tracescope-connector'
const zipPath = join(distDir, `${folderName}-${version}.zip`)

const excludeNames = new Set(['.DS_Store', 'Thumbs.db'])
const stageRoot = mkdtempSync(join(tmpdir(), 'tracescope-conn-'))
const stagePkg = join(stageRoot, folderName)

try {
  mkdirSync(stagePkg, { recursive: true })
  cpSync(pkgDir, stagePkg, {
    recursive: true,
    filter: (src) => !excludeNames.has(src.split(/[/\\]/).pop()),
  })
  mkdirSync(distDir, { recursive: true })
  if (existsSync(zipPath)) rmSync(zipPath)

  if (process.platform === 'win32') {
    const ps = `Compress-Archive -Path '${stagePkg.replace(/'/g, "''")}' -DestinationPath '${zipPath.replace(/'/g, "''")}' -Force`
    execFileSync('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', ps], {
      stdio: 'inherit',
    })
  } else {
    execFileSync('zip', ['-r', zipPath, folderName], { cwd: stageRoot, stdio: 'inherit' })
  }
  console.log(`packed ${zipPath}`)
} finally {
  rmSync(stageRoot, { recursive: true, force: true })
}
