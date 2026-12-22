export interface FlowStep { n: string; c: string[] }
export interface Project {
  id: string;
  short: string;
  dig: string;
  dom: DomainId;
  tag: string;
  n: string;
  d: string;
  big: string;
  bl: string;
  flagship?: boolean;
  hl: string[];
  sk: SkillId[];
  ch: string[];
  flow: FlowStep[];
  link: { label: string; href: string };
}
export type DomainId = 'air' | 'space' | 'life' | 'bio' | 'rai' | 'data' | 'nlp';
export type SkillId = 'gnn' | 'ml' | 'mlops' | 'genai' | 'rai' | 'de';
export interface Chapter {
  leg: string; place: string; title: string; sub: string;
  logo?: string; e: string; badge?: string; tx: string;
  stats?: [string, string][]; photo?: string; ul?: string[];
  roles?: { role: string; badge?: string; date: string; txt: string; go?: string }[];
  open?: boolean; next?: boolean; cta?: boolean;
}
export interface Habit { k: string; t: string; p: string; go: string }
export interface Lens { id: string; n: string; t: string; i: [string, string][]; go: { label: string; open?: string; href?: string } }
