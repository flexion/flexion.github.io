import { describe, test, expect } from 'bun:test'
import { renderToHtml } from '../../src/build/render'
import { AreaPage } from '../../src/pages/labs/area'
import { ProjectsIndex } from '../../src/pages/labs/projects-index'
import { NotesIndex } from '../../src/pages/labs/notes-index'
import { labs, areas } from '../fixtures/workbench'

const config = { basePath: '/', buildTime: '2026-05-01T12:00:00Z' }
const at = (html: string, s: string) => html.indexOf(s)

describe('AreaPage', () => {
  test('renders title, summary, body, projects in area order, then notes naming them', async () => {
    const html = await renderToHtml(<AreaPage area={areas[0]} labs={labs} config={config} />)
    expect(html).toMatch(/<h1[^>]*>Public services, digitized<\/h1>/)
    expect(html).toContain('Tools from agency work.')
    expect(html).toContain('<strong>public services</strong>')
    expect(at(html, '/projects/messaging/')).toBeLessThan(at(html, '/projects/forms/'))
    expect(html).not.toContain('/projects/iml/')
    expect(at(html, '/projects/forms/')).toBeLessThan(at(html, '/notes/2026-10-b/'))
    expect(html).not.toContain('/notes/2026-12-d/')
  })

  test('omits the notes section when no note names its projects', async () => {
    const html = await renderToHtml(<AreaPage area={areas[0]} labs={{ ...labs, notes: [] }} config={config} />)
    expect(html).not.toContain('id="notes-heading"')
  })
})

describe('ProjectsIndex', () => {
  test('groups projects by area, in area order, then lists the rest under Other projects', async () => {
    const html = await renderToHtml(<ProjectsIndex areas={areas} labs={labs} config={config} />)
    expect(html).toMatch(/<h1[^>]*>Projects<\/h1>/)
    expect(at(html, 'Public services, digitized')).toBeLessThan(at(html, 'AI interaction'))
    expect(at(html, '/projects/iml/')).toBeLessThan(at(html, 'Other projects'))
    expect(at(html, 'Other projects')).toBeLessThan(at(html, '/projects/loose/'))
  })

  test('has no Other projects section when every project has an area', async () => {
    const html = await renderToHtml(
      <ProjectsIndex areas={areas} labs={{ ...labs, projects: labs.projects.slice(0, 3) }} config={config} />,
    )
    expect(html).not.toContain('Other projects')
  })
})

describe('NotesIndex', () => {
  test('lists every note newest first, as h2 cards under one h1', async () => {
    const html = await renderToHtml(<NotesIndex labs={labs} config={config} />)
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1)
    const order = ['2026-12-d', '2026-11-c', '2026-10-b', '2026-09-a'].map((s) => at(html, `/notes/${s}/`))
    expect(order.every((i) => i > -1)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)
  })

  test('says so when there are no notes', async () => {
    const html = await renderToHtml(<NotesIndex labs={{ ...labs, notes: [] }} config={config} />)
    expect(html).toContain('No notes yet.')
  })
})
