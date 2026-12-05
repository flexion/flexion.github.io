import { PreviewBanner } from './index'

export function PreviewBannerExamples() {
  return (
    <section id="preview-banner">
      <h2>Preview banner</h2>
      <p>
        Rendered by the layout at the top of every page when the build is a branch preview (any base path other
        than <code>/</code>). Production never shows it. Preview builds also carry
        <code>&lt;meta name="robots" content="noindex, nofollow"&gt;</code>.
      </p>
      <PreviewBanner />
    </section>
  )
}
