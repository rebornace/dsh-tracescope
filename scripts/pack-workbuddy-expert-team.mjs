#!/usr/bin/env node
/**
 * Pack workbuddy/tracescope-qa-expert-team into an upload zip for WorkBuddy.
 *
 * Usage:
 *   node scripts/pack-workbuddy-expert-team.mjs
 *   node scripts/pack-workbuddy-expert-team.mjs --mcp=stdio
 *   node scripts/pack-workbuddy-expert-team.mjs --mcp=http
 *
 * Output: workbuddy/dist/tracescope-qa-expert-team-<version>[-http].zip
 */
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'

const __dirname = dirname(fileURLToPath(import.meta.url))
const repoRoot = join(__dirname, '..')
const pkgDir = join(repoRoot, 'workbuddy', 'tracescope-qa-expert-team')
const distDir = join(repoRoot, 'workbuddy', 'dist')

const mcpMode = (() => {
  const arg = process.argv.find((a) => a.startsWith('--mcp='))
  if (!arg) return 'stdio'
  const v = arg.slice('--mcp='.length).toLowerCase()
  if (v === 'stdio' || v === 'http') return v
  throw new Error(`Unknown --mcp=${v}; use stdio or http`)
})()

if (!existsSync(pkgDir)) {
  console.error(`missing package dir: ${pkgDir}`)
  process.exit(1)
}

const pluginJson = JSON.parse(
  readFileSync(join(pkgDir, '.codebuddy-plugin', 'plugin.json'), 'utf8'),
)
const version = pluginJson.version || '0.0.0'
const folderName = 'tracescope-qa-expert-team'
const zipBase = mcpMode === 'http'
  ? `${folderName}-${version}-http`
  : `${folderName}-${version}`
const zipPath = join(distDir, `${zipBase}.zip`)

const excludeNames = new Set([
  'LISTING.md',
  '.mcp.http.json',
  '.DS_Store',
  'Thumbs.db',
])

const stageRoot = mkdtempSync(join(tmpdir(), 'tracescope-wb-'))
const stagePkg = join(stageRoot, folderName)

try {
  mkdirSync(stagePkg, { recursive: true })
  cpSync(pkgDir, stagePkg, {
    recursive: true,
    filter: (src) => {
      const base = src.split(/[/\\]/).pop()
      if (excludeNames.has(base)) return false
      return true
    },
  })

  if (mcpMode === 'http') {
    const httpCfg = readFileSync(join(pkgDir, '.mcp.http.json'), 'utf8')
    writeFileSync(join(stagePkg, '.mcp.json'), httpCfg)
  }

  mkdirSync(distDir, { recursive: true })
  if (existsSync(zipPath)) rmSync(zipPath)

  if (process.platform === 'win32') {
    // Compress-Archive paths: stage the folder then zip it
    const ps = [
      `$ErrorActionPreference='Stop'`,
      `Compress-Archive -Path '${stagePkg.replace(/'/g, "''")}' -DestinationPath '${zipPath.replace(/'/g, "''")}' -Force`,
    ].join('; ')
    execFileSync(
      'powershell.exe',
      ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', ps],
      { stdio: 'inherit' },
    )
  } else {
    execFileSync('zip', ['-r', zipPath, folderName], {
      cwd: stageRoot,
      stdio: 'inherit',
    })
  }

  console.log(`packed ${zipPath}`)
  console.log(`mcp mode: ${mcpMode}`)
} finally {
  rmSync(stageRoot, { recursive: true, force: true })
}
