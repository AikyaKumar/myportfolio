import type { Chapter, DomainId, Habit, Lens, SkillId } from '../types';

/* ------------------------------------------------------------------
   Everything you may want to edit on the page lives in src/data:
   projects.ts (case studies) and this file (story, habits, lenses, toolbox).
   ------------------------------------------------------------------ */

export const DOMAINS: { id: DomainId; n: string; e: string }[] = [
  { id: 'air', n: 'Aviation', e: '✈️' },
  { id: 'space', n: 'Space', e: '🪐' },
  { id: 'life', n: 'Life sciences', e: '🧬' },
  { id: 'bio', n: 'Biomedical', e: '💊' },
  { id: 'rai', n: 'Finance & risk', e: '🏦' },
  { id: 'data', n: 'Data & cloud', e: '☁️' },
  { id: 'nlp', n: 'Sports & NLP', e: '⚽' },
];

export const SKILLS: { id: SkillId; n: string }[] = [
  { id: 'gnn', n: 'Graph ML' },
  { id: 'ml', n: 'Machine Learning' },
  { id: 'mlops', n: 'MLOps & Cloud' },
  { id: 'genai', n: 'GenAI & NLP' },
  { id: 'rai', n: 'Responsible AI' },
  { id: 'de', n: 'Data Engineering' },
];

export const KIT: [string, number, string[]][] = [
  ['Languages & Core', 1, ['Python', 'SQL', 'PySpark']],
  ['ML & Graph AI', 2, ['PyTorch', 'PyTorch Geometric', 'scikit-learn', 'SciPy', 'XGBoost', 'FLAML AutoML', 'NetworkX', 'SHAP', 'LIME']],
  ['GenAI & NLP', 3, ['Hugging Face', 'RoBERTa', 'GPT-4o mini', 'PaddleOCR', 'NVIDIA NeMo Retriever', 'LLM agents']],
  ['Data & MLOps', 4, ['Databricks', 'Azure ML', 'Delta Lake', 'Unity Catalog', 'Azure Data Factory', 'dbt', 'BigQuery', 'Vertex AI', 'Kafka']],
  ['Tools & Delivery', 5, ['Docker', 'Git', 'pytest', 'Streamlit', 'Tableau', 'Azure DevOps', 'MongoDB']],
];

export const HEADLINE_WORDS = ['flight networks', '~300M bookings', 'satellite orbits', 'scientific papers', 'messy logs'];

export const HUD = ['Takeoff', 'Climb', 'Crossing continents', 'Cruising altitude', 'Cleared for landing'];

export const CHAPTERS: Chapter[] = [
  {
    leg: '2018 – 2022', place: 'Tumkur, India', title: 'Where the maths started',
    sub: 'B.E. Telecommunications Engineering · Sri Siddhartha Institute of Technology',
    logo: 'logo-ssit.png', e: 'SSIT', badge: 'Graduated',
    tx: 'Signals, probability and network theory taught me to find structure in noise. The same instinct drives my work on graphs today.',
    stats: [['8.6', 'CGPA out of 10'], ['Outstanding', 'grade (“O”), final-year IoT project']],
    ul: ['Linear algebra, probability, network theory, signal processing and pattern recognition', 'Final-year IoT environmental monitoring project, graded O (Outstanding)'],
  },
  {
    leg: 'Sep 2022 – Sep 2024', place: 'Hyderabad, India', title: 'First real altitude',
    sub: 'Capgemini · Data Quality', logo: 'logo-capgemini.png', e: 'CG',
    tx: 'This is where I learned what “production” means: data that people rely on every day, monitored around the clock.',
    stats: [['3,000+', 'locations monitored'], ['99.9%', 'availability']],
    roles: [
      { role: 'Senior Data Analyst', badge: 'Promoted', date: 'Apr 2023 – Sep 2024', txt: 'Ran automated KPI monitoring across 3,000+ locations at 99.9% availability.' },
      { role: 'Data Analyst', date: 'Sep 2022 – Apr 2023', txt: 'Joined the data quality team and built ELT and validation pipelines in Python and SQL.' },
    ],
  },
  {
    leg: 'Oct 2024 – Sep 2026', place: 'Heidelberg, Germany', title: 'A new country, deeper maths',
    sub: 'M.Sc. Applied Data Science and Analytics · SRH University Heidelberg',
    logo: 'logo-srh.png', e: 'SRH', badge: 'Graduated',
    tx: 'Graph analytics, distributed systems and cloud infrastructure, plus German, NASA hackathons and a healthcare hackathon along the way.',
    stats: [['1.7', 'final grade'], ['2', 'NASA Space Apps hackathons']], photo: 'about.jpeg',
    ul: ['Advanced machine learning, graph analytics, distributed systems and cloud infrastructure', 'Thesis with Lufthansa Group on GNNs for airline networks', 'NASA Space Apps 2025 and 2026, and a healthcare hackathon in Pristina'],
  },
  {
    leg: 'Jan 2026 – Sep 2026', place: 'Frankfurt, Germany', title: 'Where it became real',
    sub: 'Lufthansa Group', logo: 'logo-lufthansa.png', e: 'LH', open: true,
    tx: 'An internship and a thesis under one roof: production MLOps on one side, graph research for the network planning team on the other.',
    stats: [['~300M', 'booking records scored'], ['0.846', 'R² on a held-out season']],
    roles: [
      { role: 'Data Science Intern', date: 'Jan 2026 – Sep 2026', txt: 'Moved ML pipelines to governed Azure ML at airline scale.', go: 'acs' },
      { role: 'Master Thesis Researcher', date: 'Apr 2026 – Sep 2026', txt: 'Graph neural networks for demand forecasting, with the network planning team.', go: 'thesis' },
    ],
  },
  {
    leg: 'Now', place: 'Germany & remote', title: 'Next destination: your team',
    sub: 'Open to full-time Data Science, MLOps and AI Engineering roles', e: '✈', next: true, cta: true,
    tx: 'I’m looking for a team with real data, real users and a decision that depends on the answer. Available immediately.',
  },
];

export const HABITS: Habit[] = [
  { k: 'What I bring', t: 'I ship, not just prototype.', p: 'At Lufthansa Group I replaced manual quarterly batch jobs with a governed Azure ML pipeline, complete with automated deployment gates and GDPR-compliant data handling.', go: 'acs' },
  { k: 'What I bring', t: 'I go deep when it matters.', p: 'My master thesis trained an inductive GraphSAGE model on airline schedule and ticketing data that forecasts demand even for airports it never saw in training.', go: 'thesis' },
  { k: 'What I bring', t: 'I translate.', p: 'I presented my thesis results to Lufthansa’s network planning team, and I explain models to planners and non-technical colleagues so results turn into decisions.', go: 'thesis' },
  { k: 'How I work', t: 'I start with the decision, not the model.', p: 'The first question is what someone needs to do differently. For the airline network, that led to node-removal simulations that show which hubs are critical and where to reroute.', go: 'thesis' },
  { k: 'How I work', t: 'I distrust a good score.', p: 'In my credit-risk audit, 99.2% accuracy fell to a PR-AUC of 0.082 once I removed target leakage. Ablations, red-teaming and EU AI Act checks are how I make sure results hold up.', go: 'credit' },
  { k: 'How I work', t: 'I leave things runnable.', p: 'Every project ends with documentation the next person can use: a handoff guide for the internship pipeline, a model card and risk register for the audit.', go: 'acs' },
];

export const LENSES: Lens[] = [
  { id: 'rec', n: 'Recruiter', t: 'The 20-second version', i: [['Immediately', 'available, Germany & remote'], ['English C1 · German B1', 'languages'], ['M.Sc. 2026', 'SRH Heidelberg, grade 1.7'], ['2 employers', 'Capgemini · Lufthansa Group']], go: { label: 'Download resume', href: 'assets/resume.pdf' } },
  { id: 'mgr', n: 'Hiring manager', t: 'Impact, in numbers', i: [['~30% faster', 'and up to 60% cheaper runs'], ['40%', 'relative error reduction vs. baselines'], ['R² 0.846', 'on a held-out season'], ['Audit-ready', 'GDPR, EU AI Act, model cards']], go: { label: 'Open the flagship case study', open: 'acs' } },
  { id: 'eng', n: 'Engineer', t: 'What’s under the hood', i: [['Azure ML + MLflow', 'governed pipeline, ONNX export'], ['PyTorch Geometric', 'edge-aware, inductive GraphSAGE'], ['Databricks · Delta', 'Unity Catalog, ~300M rows'], ['Kafka · dbt · BigQuery', 'streaming and ELT']], go: { label: 'Explore the skill graph', href: '#skills' } },
];

export const SATURN_FACTS = [
  'I chase Saturn and Venus sightings, and paint to switch off. (Tap Saturn.)',
  'Saturn’s rings are made mostly of water ice. Seen through a telescope, they never get old.',
  'Venus is the brightest planet in our sky. Catching it at dusk is the easiest win in stargazing.',
];

export const LINKS = {
  email: 'aikyasirakumar04@gmail.com',
  linkedin: 'https://www.linkedin.com/in/aikya-s-k-kumar-69031b1ab/',
  github: 'https://github.com/AikyaKumar',
  duolingo: 'https://www.duolingo.com/profile/AikyaSKumar',
};
export const DUOLINGO = { user: 'AikyaSKumar', api: '', fallback: { xp: 63136, streak: 358 } };
