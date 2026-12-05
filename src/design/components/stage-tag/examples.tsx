import { StageTag, DraftNotice, Byline } from './index'
import { STAGES } from '../../../labs/model'

export function StageTagExamples() {
  return (
    <section id="stage-tag">
      <h2>Stage tag, draft notice and byline</h2>
      <p>Every Labs project carries a stage. Detail pages show what the stage promises next to the label.</p>
      <h3>Stages</h3>
      <div class="l-cluster">
        {STAGES.map((s) => (
          <StageTag stage={s} />
        ))}
      </div>
      <h3>With promise</h3>
      <StageTag stage="experiment" withPromise />
      <h3>Draft notice</h3>
      <DraftNotice />
      <h3>Byline</h3>
      <Byline people={['octocat', 'hubot']} />
    </section>
  )
}
