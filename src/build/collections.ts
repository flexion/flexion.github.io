import { parse as parseYaml } from 'yaml'
import { readdir } from 'node:fs/promises'
import { join } from 'node:path'

// A content collection is a folder of markdown files, content/<name>/<slug>.md,
// each with YAML front-matter. See docs/content-collections.md.

export type CollectionItem<T> = {
  slug: string // file name without .md; stable, used in URLs
  data: T // validated front-matter
  body: string // markdown after the front-matter, trimmed
}

const FRONTMATTER_RE = /^---\n([\s\S]*?)\n---\n?/
const SLUG_RE = /^[a-z0-9][a-z0-9-]*$/

// Loads and validates every item in content/<name>/. A missing folder is an
// empty collection. Items are sorted by slug; callers re-sort as needed.
export async function loadCollection<T>(
  rootDir: string,
  name: string,
  parse: (fields: Fields) => T,
): Promise<CollectionItem<T>[]> {
  const dir = join(rootDir, 'content', name)
  let files: string[]
  try {
    files = await readdir(dir)
  } catch {
    return []
  }

  const items: CollectionItem<T>[] = []
  for (const file of files.sort()) {
    if (!file.endsWith('.md')) continue
    const slug = file.slice(0, -'.md'.length)
    const where = `content/${name}/${file}`
    if (!SLUG_RE.test(slug)) {
      throw new Error(`${where}: file name must be lowercase letters, digits and hyphens`)
    }
    const raw = await Bun.file(join(dir, file)).text()
    const match = raw.match(FRONTMATTER_RE)
    if (!match) throw new Error(`${where}: missing YAML front-matter`)
    const parsed = parseYaml(match[1]) ?? {}
    if (typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error(`${where}: front-matter must be a mapping`)
    }
    const data = parse(new Fields(where, parsed as Record<string, unknown>))
    items.push({ slug, data, body: raw.slice(match[0].length).trim() })
  }
  return items
}

// Typed, error-reporting access to one item's front-matter.
export class Fields {
  constructor(
    readonly where: string,
    readonly raw: Record<string, unknown>,
  ) {}

  fail(field: string, message: string): never {
    throw new Error(`${this.where}: "${field}" ${message}`)
  }

  string(field: string): string {
    const v = this.raw[field]
    if (typeof v !== 'string' || v.trim() === '') this.fail(field, 'is required and must be a string')
    return v
  }

  optionalString(field: string): string | undefined {
    const v = this.raw[field]
    if (v === undefined || v === null) return undefined
    if (typeof v !== 'string') this.fail(field, 'must be a string')
    return v
  }

  number(field: string, fallback?: number): number {
    const v = this.raw[field]
    if (v === undefined && fallback !== undefined) return fallback
    if (typeof v !== 'number') this.fail(field, 'is required and must be a number')
    return v
  }

  boolean(field: string, fallback: boolean): boolean {
    const v = this.raw[field]
    if (v === undefined) return fallback
    if (typeof v !== 'boolean') this.fail(field, 'must be true or false')
    return v
  }

  oneOf<const V extends string>(field: string, values: readonly V[], fallback?: V): V {
    const v = this.raw[field]
    if (v === undefined && fallback !== undefined) return fallback
    if (typeof v !== 'string' || !values.includes(v as V)) {
      this.fail(field, `must be one of ${values.join(', ')}`)
    }
    return v as V
  }

  // A date written YYYY-MM-DD (the yaml package's default schema keeps it a string).
  date(field: string): string {
    const v = this.string(field)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) this.fail(field, 'must be a date written YYYY-MM-DD')
    return v
  }

  optionalDate(field: string): string | undefined {
    return this.raw[field] === undefined ? undefined : this.date(field)
  }

  stringList(field: string): string[] {
    const v = this.raw[field]
    if (v === undefined || v === null) return []
    if (!Array.isArray(v) || v.some((s) => typeof s !== 'string' || s === '')) {
      this.fail(field, 'must be a list of strings')
    }
    return v as string[]
  }

  list<T>(field: string, parse: (item: Fields, index: number) => T): T[] {
    const v = this.raw[field]
    if (v === undefined || v === null) return []
    if (!Array.isArray(v)) this.fail(field, 'must be a list')
    return v.map((item, i) => {
      if (!item || typeof item !== 'object' || Array.isArray(item)) {
        this.fail(`${field}[${i}]`, 'must be a mapping')
      }
      return parse(new Fields(`${this.where} ${field}[${i}]`, item as Record<string, unknown>), i)
    })
  }
}

export type Ref = { from: string; field: string; to: string }

// Fails the build if any reference names an item that does not exist. Lists
// every broken reference at once so one build run shows them all.
export function assertRefs(refs: Ref[], known: Iterable<string>, targetLabel: string): void {
  const names = new Set(known)
  const broken = refs.filter((r) => !names.has(r.to))
  if (broken.length === 0) return
  const lines = broken.map((r) => `  ${r.from}: "${r.field}" names unknown ${targetLabel} "${r.to}"`)
  throw new Error(`Broken references:\n${lines.join('\n')}`)
}

// Collects refs from every item of a collection.
export function refsOf<T>(
  name: string,
  items: CollectionItem<T>[],
  field: string,
  get: (data: T) => string[] | string | undefined,
): Ref[] {
  return items.flatMap((item) => {
    const v = get(item.data)
    const targets = v === undefined ? [] : Array.isArray(v) ? v : [v]
    return targets.map((to) => ({ from: `content/${name}/${item.slug}.md`, field, to }))
  })
}
