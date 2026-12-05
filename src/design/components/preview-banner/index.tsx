// Shown at the top of every page on a branch preview build (see isPreview in
// src/build/config.ts). Production never renders it.
export function PreviewBanner() {
  return (
    <aside class="preview-banner" aria-label="Preview notice">
      <p>
        <strong>Preview, not final.</strong> This is a work-in-progress version of Flexion Labs. Its content
        may be draft or sample. <a href="https://labs.flexion.us/">Go to the live site</a>.
      </p>
    </aside>
  )
}
