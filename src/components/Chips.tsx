export function Chips({ skills = [], tools = [] }: { skills?: string[]; tools?: string[] }) {
  return (
    <div className="chips">
      {skills.map((s) => <span key={s} className="sk">{s}</span>)}
      {tools.map((t) => <span key={t}>{t}</span>)}
    </div>
  );
}
