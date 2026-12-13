import { SkillGraph } from './SkillGraph';

export function Skills({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <section id="skills">
      <div className="wrap">
        <p className="eyebrow">The toolkit, as a network</p>
        <h2>My portfolio is a graph. <span className="acc">Fittingly.</span></h2>
        <p className="lead">
          I research graph neural networks, so I mapped my work the same way. Tap a domain or skill to light up its projects, drag nodes around,
          or tap a project to open its case study.
        </p>
        <SkillGraph onOpen={onOpen} />
      </div>
    </section>
  );
}
