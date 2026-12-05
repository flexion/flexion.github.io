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

  test('links to each area inline, in order, under the intro', async () => {
    const html = await render()
    const at = (s: string) => html.indexOf(s)
    expect(html).toContain('class="home-areas"')
    expect(at('href="/areas/public-services/"')).toBeGreaterThan(-1)
    expect(at('href="/areas/public-services/"')).toBeLessThan(at('href="/areas/ai-interaction/"'))
  })

  test('shows projects and notes in one list, newest first, with links to all projects and notes', async () => {
    const html = await render()
    expect(html).toContain('Latest')
    const feed = html.slice(html.indexOf('class="feed"'))
    const at = (s: string) => feed.indexOf(s)
    // By month: Fourth note 2026-12; IML (period 2026-11) before Third note 2026-11; Forms (2026-10) before
    // Second note 2026-10; First note 2026-09; Messaging and Loose end have no period and come last.
    const order = ['Fourth note', '>IML<', 'Third note', '>Forms<', 'Second note', 'First note', '>Messaging<', '>Loose end<']
    for (let i = 1; i < order.length; i++) expect(at(order[i - 1])).toBeLessThan(at(order[i]))
    expect(feed).toContain('<time datetime="2026-11">November 2026</time>')
    expect(feed).not.toContain('Updated')
    expect(html).toContain('href="/projects/"')
    expect(html).toContain('href="/notes/"')
  })

  test('omits the feed when there is nothing to show', async () => {
    const html = await render(config, { projects: [], notes: [] })
    expect(html).not.toContain('class="feed"')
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
