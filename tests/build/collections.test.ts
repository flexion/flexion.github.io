import { describe, test, expect } from 'bun:test'
import { join } from 'node:path'
import { loadCollection, assertRefs, refsOf, type Fields } from '../../src/build/collections'

const FIXTURES = join(import.meta.dir, '..', 'fixtures', 'collections')

type Thing = { title: string; order: number; tags: string[]; started?: string; friend?: string }
const parseThing = (f: Fields): Thing => ({
  title: f.string('title'),
  order: f.number('order'),
  tags: f.stringList('tags'),
  started: f.optionalDate('started'),
  friend: f.optionalString('friend'),
})

describe('loadCollection', () => {
  test('loads markdown items sorted by slug, with front-matter and body', async () => {
    const items = await loadCollection(join(FIXTURES, 'ok'), 'things', parseThing)
    expect(items.map((i) => i.slug)).toEqual(['alpha', 'beta'])
    expect(items[1].data).toEqual({ title: 'Beta', order: 2, tags: ['x', 'y'], started: '2026-11-01', friend: 'alpha' })
    expect(items[1].body).toBe('Beta body.')
    expect(items[0].body).toBe('')
  })

  test('a missing folder is an empty collection', async () => {
    expect(await loadCollection(join(FIXTURES, 'ok'), 'nothing-here', parseThing)).toEqual([])
  })

  test('rejects file names that are not URL-safe slugs', async () => {
    await expect(loadCollection(join(FIXTURES, 'bad'), 'things', parseThing)).rejects.toThrow(
      'content/things/Bad_Name.md: file name must be',
    )
  })

  test('names the file and field when validation fails', async () => {
    const strict = (f: Fields) => ({ kind: f.oneOf('kind', ['a', 'b'] as const) })
    await expect(loadCollection(join(FIXTURES, 'ok'), 'things', strict)).rejects.toThrow(
      'content/things/alpha.md: "kind" must be one of a, b',
    )
  })
})

describe('assertRefs', () => {
  test('passes when every reference resolves', async () => {
    const items = await loadCollection(join(FIXTURES, 'ok'), 'things', parseThing)
    const refs = refsOf('things', items, 'friend', (d) => d.friend)
    expect(() => assertRefs(refs, items.map((i) => i.slug), 'thing')).not.toThrow()
  })

  test('lists every broken reference', () => {
    const refs = [
      { from: 'content/a/x.md', field: 'area', to: 'nope' },
      { from: 'content/a/y.md', field: 'area', to: 'gone' },
      { from: 'content/a/z.md', field: 'area', to: 'ok' },
    ]
    expect(() => assertRefs(refs, ['ok'], 'area')).toThrow(
      'Broken references:\n  content/a/x.md: "area" names unknown area "nope"\n  content/a/y.md: "area" names unknown area "gone"',
    )
  })
})
