import { describe, test, expect, beforeAll } from 'bun:test'
import { buildSite } from '../../src/build/entry.tsx'
import { mkdtempSync, readFileSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

let outDir: string

beforeAll(async () => {
  outDir = mkdtempSync(join(tmpdir(), 'flexion-labs-dist-'))
  await buildSite({
    rootDir: process.cwd(),
    outDir,
    basePath: '/',
    now: new Date('2026-04-27T12:00:00Z'),
  })
})

describe('build smoke', () => {
  const expectedPaths = [
    'index.html',
    'commitment/index.html',
    'projects/index.html',
    'projects/iml/index.html',
    'notes/index.html',
    'notes/2026-11-flexcars/index.html',
    'areas/public-services/index.html',
    'areas/ai-interaction/index.html',
  ]

  for (const path of expectedPaths) {
    test(`produces ${path}`, () => {
      const full = join(outDir, path)
      expect(existsSync(full)).toBe(true)
      const content = readFileSync(full, 'utf8')
      expect(content).toContain('<!doctype html>')
      expect(content.length).toBeGreaterThan(100)
    })
  }

  test('home shows each area and the latest note', () => {
    const html = readFileSync(join(outDir, 'index.html'), 'utf8')
    expect(html).toContain('href="/areas/public-services/"')
    expect(html).toContain('href="/areas/ai-interaction/"')
    expect(html).toContain('href="/notes/2026-11-flexcars/"')
  })

  test('the AI interaction area lists IML and the FlexCARS note', () => {
    const html = readFileSync(join(outDir, 'areas/ai-interaction/index.html'), 'utf8')
    expect(html).toContain('href="/projects/iml/"')
    expect(html).toContain('href="/notes/2026-11-flexcars/"')
  })

  test('does not produce a work directory', () => {
    const workDir = join(outDir, 'work')
    expect(existsSync(workDir)).toBe(false)
  })
})
