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
    'questions/building-forms-without-code/index.html',
    'questions/texting-in-their-language/index.html',
    'questions/reading-real-uploads/index.html',
    'questions/asking-for-a-dashboard/index.html',
    'questions/answering-from-event-documents/index.html',
    'questions/adapting-lessons-without-student-data/index.html',
    'trials/index.html',
    'trials/scoring-handwritten-stories/index.html',
    'trials/conference-guide/index.html',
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

  test('home page links to every trial', () => {
    const home = readFileSync(join(outDir, 'index.html'), 'utf8')
    for (const slug of ['reading-tax-forms-from-photos', 'scoring-handwritten-stories', 'conference-guide', 'lesson-supports-teachers-approve', 'pulling-fields-from-pdf-forms', 'drafting-a-form-from-policy']) {
      expect(home).toContain(`href="/trials/${slug}/"`)
    }
  })

  test('home page links to every question', () => {
    const home = readFileSync(join(outDir, 'index.html'), 'utf8')
    for (const slug of ['building-forms-without-code', 'texting-in-their-language', 'reading-real-uploads', 'asking-for-a-dashboard']) {
      expect(home).toContain(`href="/questions/${slug}/"`)
    }
  })

  test('the AI question page shows the FlexCARS note and the IML project', () => {
    const page = readFileSync(join(outDir, 'questions/asking-for-a-dashboard/index.html'), 'utf8')
    expect(page).toContain('href="/notes/2026-11-flexcars/"')
    expect(page).toContain('href="/projects/iml/"')
  })

  test('does not produce a work directory', () => {
    const workDir = join(outDir, 'work')
    expect(existsSync(workDir)).toBe(false)
  })
})
