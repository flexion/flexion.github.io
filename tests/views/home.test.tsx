import { describe, test, expect } from 'bun:test'
import { renderToHtml } from '../../src/build/render'
import { Home } from '../../src/pages/home'
import { labs, areas, learnMore } from '../fixtures/workbench'

const config = { basePath: '/', buildTime: '2026-05-01T12:00:00Z' }
const render = (c = config, l = labs) => renderToHtml(<Home learnMore={learnMore} areas={areas} labs={l} config={c} />)
const headings = (html: string) => [...html.matchAll(/<h([1-6])[^>]*>/g)].map((m) => Number(m[1]))

describe('Home', () => {
  test('renders "Flexion Labs" as the only h1, with the plain-voice opening', async () => {
    const html = await render()
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1)
    expect(html).toMatch(/<h1[^>]*>Flexion Labs<\/h1>/)
    expect(html).toContain('We build software for government agencies.')
  })

  test('headings never skip a level', async () => {
    const levels = headings(await render())
    for (let i = 1; i < levels.length; i++) expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1)
  })

  test('lists every project in one table, grouped by area in order, with leftovers last', async () => {
    const html = await render()
    const table = html.slice(html.indexOf('class="catalog-table"'))
    const at = (s: string) => table.indexOf(s)
    expect(html).toMatch(/id="catalog-heading">What(&#39;|')s here</)
    const order = ['Public sector open source', '>Messaging<', '>Forms<', 'AI interaction', '>IML<', 'Other projects', '>Loose end<']
    for (let i = 1; i < order.length; i++) expect(at(order[i - 1])).toBeLessThan(at(order[i]))
    expect(table).toContain('<th scope="col">Where it stands</th>')
  })

  test("shows each project's state, license and period, falling back to the stage promise", async () => {
    const html = await render()
    expect(html).toContain('Not in use anywhere.')
    expect(html).toContain('Apache 2.0')
    expect(html).toContain('October 2026')
    expect(html).toContain('Shared as is, with no promise of updates or support.')
  })

  test('lists the latest notes by date, with a link to all notes', async () => {
    const html = await render()
    const notes = html.slice(html.indexOf('class="home-notes"'))
    expect(notes.indexOf('Fourth note')).toBeLessThan(notes.indexOf('Third note'))
    expect(notes).toContain('<time datetime="2026-12-01">')
    expect(notes).toContain('href="/notes/"')
  })

  test('omits the table and notes when there is nothing to show', async () => {
    const html = await render(config, { projects: [], notes: [] })
    expect(html).not.toContain('class="catalog-table"')
    expect(html).not.toContain('class="home-notes"')
  })

  test('renders the Learn more section with commitment and about teasers', async () => {
    const html = await render()
    expect(html).toContain('Learn more')
    expect(html).toContain('Our open source commitment')
    expect(html).toContain('Flexion is open by default.')
    expect(html).toContain('About Flexion')
    expect(html).toContain('href="/commitment/"')
    expect(html).toContain('href="https://flexion.us/"')
  })

  test('the primary navigation links to Projects and Notes', async () => {
    const html = await render()
    const nav = html.slice(html.indexOf('aria-label="Primary"'))
    expect(nav).toMatch(/href="\/projects\/">Projects</)
    expect(nav).toMatch(/href="\/notes\/">Notes</)
  })

  test('prefixes internal links with the base path', async () => {
    const html = await render({ ...config, basePath: '/preview/v-workbench/' })
    expect(html).toContain('href="/preview/v-workbench/areas/public-services/"')
    expect(html).toContain('href="/preview/v-workbench/projects/forms/"')
    expect(html).toContain('href="/preview/v-workbench/notes/2026-12-d/"')
    expect(html).toContain('href="/preview/v-workbench/notes/"')
    expect(html).not.toMatch(/href="\/(areas|projects|notes|commitment)\//)
  })
})
