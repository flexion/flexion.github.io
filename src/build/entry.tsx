import { mkdir, writeFile, copyFile, readdir, stat } from 'node:fs/promises'
import { join, dirname, relative } from 'node:path'
import { renderToHtml } from './render'
import { createConfig, getBasePath } from './config'
import { loadCatalog } from '../catalog/load'
import { loadHero } from './hero'
import { allRoutes } from './routes'
import { loadLabs, type Labs } from '../labs/model'
import { ProjectPage } from '../pages/labs/project'
import { NotePage } from '../pages/labs/note'
import { NotesIndex } from '../pages/labs/notes-index'
import { ProjectsIndex } from '../pages/labs/projects-index'
import { QuestionPage } from '../pages/questions/question'
import { QuestionsIndex } from '../pages/questions/index'
import { loadQuestions, type Question } from '../labs/questions'
import { loadTrials, type Trial } from '../labs/trials'
import { TrialPage } from '../pages/trials/trial'
import { TrialsIndex } from '../pages/trials/index'
import type { CollectionItem } from './collections'
import { Home } from '../pages/home'
import { WorkIndex } from '../pages/work/index'
import { WorkDetail } from '../pages/work/detail'
import { Health } from '../pages/work/health'
import { Commitment } from '../pages/commitment'
import { DesignSystem } from '../pages/design-system'
import { SHOW_PER_REPO_FAILURES } from '../catalog/repo-checks'

export type BuildOptions = {
  rootDir: string
  outDir: string
  basePath?: string
  now?: Date
}

export async function buildSite(options: BuildOptions): Promise<void> {
  const rootDir = options.rootDir
  const outDir = options.outDir
  const now = options.now ?? new Date()
  const config = {
    basePath: options.basePath
      ? getBasePath(options.basePath)
      : createConfig(process.env).basePath,
    buildTime: now.toISOString(),
  }

  const [catalog, hero, labs] = await Promise.all([
    loadCatalog(rootDir),
    loadHero(rootDir),
    loadLabs(rootDir),
  ])
  const questions = await loadQuestions(rootDir, labs)
  const trials = await loadTrials(rootDir, labs, questions)
  const commitmentBody = await loadContentBody(
    join(rootDir, 'content', 'commitment.md'),
  )

  const routes = allRoutes(catalog, labs, questions, trials)

  for (const route of routes) {
    const html = await render(
      route,
      catalog,
      hero,
      labs,
      questions,
      trials,
      commitmentBody,
      config,
      now,
    )
    const outPath = join(
      outDir,
      route.path === '/'
        ? 'index.html'
        : route.path.replace(/^\//, '').replace(/\/$/, '/index.html'),
    )
    await mkdir(dirname(outPath), { recursive: true })
    await writeFile(outPath, html, 'utf8')
  }

  await copyCssTree(join(rootDir, 'src', 'design'), join(outDir, 'design'))
  await Bun.build({
    entrypoints: [join(rootDir, 'src', 'design', 'register.ts')],
    outdir: join(outDir, 'enhancements'),
    target: 'browser',
    naming: '[name].js',
    minify: true,
    sourcemap: 'linked',
  })
  await copyTree(join(rootDir, 'src', 'design', 'assets'), join(outDir, 'assets'))
  if (config.basePath === '/') {
    await copyFile(join(rootDir, 'CNAME'), join(outDir, 'CNAME'))
  }
}

async function render(
  route: ReturnType<typeof allRoutes>[number],
  catalog: Awaited<ReturnType<typeof loadCatalog>>,
  hero: Awaited<ReturnType<typeof loadHero>>,
  labs: Labs,
  questions: CollectionItem<Question>[],
  trials: CollectionItem<Trial>[],
  commitmentBody: string,
  config: { basePath: string; buildTime: string },
  now: Date,
): Promise<string> {
  switch (route.view) {
    case 'home':
      return renderToHtml(
        <Home learnMore={hero.learnMore} questions={questions} trials={trials} labs={labs} config={config} />,
      )
    case 'questions-index':
      return renderToHtml(<QuestionsIndex questions={questions} labs={labs} config={config} />)
    case 'question': {
      const question = questions.find((q) => q.slug === route.slug)!
      return renderToHtml(<QuestionPage question={question} trials={trials} labs={labs} config={config} />)
    }
    case 'trials-index':
      return renderToHtml(<TrialsIndex trials={trials} questions={questions} config={config} />)
    case 'trial': {
      const trial = trials.find((t) => t.slug === route.slug)!
      return renderToHtml(<TrialPage trial={trial} questions={questions} labs={labs} config={config} />)
    }
    case 'notes-index':
      return renderToHtml(<NotesIndex labs={labs} config={config} />)
    case 'projects-index':
      return renderToHtml(<ProjectsIndex labs={labs} config={config} />)
    case 'work-index':
      return renderToHtml(<WorkIndex catalog={catalog} config={config} />)
    case 'health':
      return renderToHtml(
        <Health
          catalog={catalog}
          now={now}
          config={config}
          showPerRepo={SHOW_PER_REPO_FAILURES}
        />,
      )
    case 'commitment':
      return renderToHtml(<Commitment body={commitmentBody} config={config} />)
    case 'design-system':
      return renderToHtml(<DesignSystem config={config} />)
    case 'project': {
      const project = labs.projects.find((p) => p.slug === route.slug)!
      return renderToHtml(<ProjectPage project={project} labs={labs} config={config} />)
    }
    case 'note': {
      const note = labs.notes.find((n) => n.slug === route.slug)!
      return renderToHtml(<NotePage note={note} labs={labs} config={config} />)
    }
    case 'work-detail': {
      const entry = catalog.find((e) => e.name === route.slug)!
      return renderToHtml(<WorkDetail entry={entry} catalog={catalog} now={now} config={config} />)
    }
  }
}

async function loadContentBody(path: string): Promise<string> {
  const raw = await Bun.file(path).text()
  return raw.replace(/^---\n[\s\S]*?\n---\n?/, '').trim()
}

async function copyCssTree(src: string, dst: string): Promise<void> {
  let entries: string[]
  try {
    entries = await readdir(src)
  } catch {
    return
  }
  await mkdir(dst, { recursive: true })
  for (const entry of entries) {
    const from = join(src, entry)
    const to = join(dst, entry)
    const info = await stat(from)
    if (info.isDirectory()) {
      await copyCssTree(from, to)
    } else if (entry.endsWith('.css')) {
      await copyFile(from, to)
    }
  }
}

async function copyTree(src: string, dst: string): Promise<void> {
  let entries: string[]
  try {
    entries = await readdir(src)
  } catch {
    return
  }
  await mkdir(dst, { recursive: true })
  for (const entry of entries) {
    const from = join(src, entry)
    const to = join(dst, entry)
    const info = await stat(from)
    if (info.isDirectory()) {
      await copyTree(from, to)
    } else {
      await copyFile(from, to)
    }
  }
}

if (import.meta.main) {
  const outDir = process.env.OUT_DIR ?? join(process.cwd(), 'dist')
  await buildSite({ rootDir: process.cwd(), outDir })
  console.log(`Built site to ${relative(process.cwd(), outDir)}/`)
}
