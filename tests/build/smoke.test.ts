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
    'projects/iml/index.html',
    'notes/2026-11-flexcars/index.html',
    'questions/index.html',
    'questions/reaching-people/index.html',
    'questions/reading-documents/index.html',
    'questions/ai-held-to-what-is-real/index.html',
    'notes/index.html',
    'projects/index.html',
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

  test('home page links to every question', () => {
    const home = readFileSync(join(outDir, 'index.html'), 'utf8')
    expect(home).toContain('href="/questions/reaching-people/"')
    expect(home).toContain('href="/questions/reading-documents/"')
    expect(home).toContain('href="/questions/ai-held-to-what-is-real/"')
  })

  test('the AI question page shows the FlexCARS note and the IML project', () => {
    const page = readFileSync(join(outDir, 'questions/ai-held-to-what-is-real/index.html'), 'utf8')
    expect(page).toContain('href="/notes/2026-11-flexcars/"')
    expect(page).toContain('href="/projects/iml/"')
  })

  test('does not produce a work directory', () => {
    const workDir = join(outDir, 'work')
    expect(existsSync(workDir)).toBe(false)
  })
})
