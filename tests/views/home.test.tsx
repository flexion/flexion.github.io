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
    expect(html).toContain('This is where we show how we work.')
    expect(html).toContain('Every page says how far along it is.')
  })

  test('headings never skip a level', async () => {
    const levels = headings(await render())
    for (let i = 1; i < levels.length; i++) expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1)
  })

  test('renders one section per area, in order, with its summary, projects in area order and a link to the area', async () => {
    const html = await render()
    const at = (s: string) => html.indexOf(s)
    expect(at('Public services, digitized')).toBeGreaterThan(-1)
    expect(at('Public services, digitized')).toBeLessThan(at('AI interaction'))
    expect(html).toContain('Tools from agency work.')
    expect(at('href="/projects/messaging/"')).toBeLessThan(at('href="/projects/forms/"'))
    expect(at('href="/projects/forms/"')).toBeLessThan(at('href="/projects/iml/"'))
    expect(html).toContain('href="/areas/public-services/"')
    expect(html).toContain('href="/areas/ai-interaction/"')
    expect(html).toContain('Experiment')
  })

  test('does not show projects outside every area', async () => {
    expect(await render()).not.toContain('/projects/loose/')
  })

  test('shows the three newest notes and links to all notes', async () => {
    const html = await render()
    expect(html).toContain('Latest notes')
    const at = (s: string) => html.indexOf(s)
    expect(at('Fourth note')).toBeGreaterThan(-1)
    expect(at('Fourth note')).toBeLessThan(at('Third note'))
    expect(at('Third note')).toBeLessThan(at('Second note'))
    expect(html).not.toContain('First note')
    expect(html).toContain('href="/notes/"')
  })

  test('omits the notes section when there are no notes', async () => {
    const html = await render(config, { ...labs, notes: [] })
    expect(html).not.toContain('Latest notes')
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
