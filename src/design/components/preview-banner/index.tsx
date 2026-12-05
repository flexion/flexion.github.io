// Shown at the top of every page on a branch preview build (see isPreview in
// src/build/config.ts). Production never renders it.
export function PreviewBanner() {
  return (
    <aside class="preview-banner" aria-label="Preview notice">
      <p>
        This is a preview of proposed changes, not the <a href="https://labs.flexion.us/">live site</a>.
      </p>
    </aside>
  )
}
