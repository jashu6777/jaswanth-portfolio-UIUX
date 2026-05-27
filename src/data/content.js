// Single source of truth — keeps content/code separate.

export const PROFILE = {
  name: 'Jaswanth Nalluri',
  title: 'Senior UI/UX Engineer',
  tagline: 'Medical devices · Regulated healthcare · Design systems',
  location: 'Dallas, TX — open to Round Lake, IL',
  email: 'Jaswanthnalluri77@gmail.com',
  phone: '(972) 654-1491',
  linkedin: 'https://linkedin.com/in/jaswanth-nalluri',
  github: 'https://github.com/jaswanth-nalluri',
};

export const ABOUT = {
  intro: 'I design complex, data-dense interfaces for clinicians and patients — where a missed tap can mean a missed dose.',
  body: [
    'For 3+ years I have built clinician-facing, touchscreen, and connected-device experiences under regulated quality standards — HIPAA, IEC 62366-1, WCAG 2.2 AA, and FDA usability guidance.',
    'My practice sits at the intersection of interaction design, design systems, and human factors. I partner closely with Engineering and Compliance to translate clinical insights and risk mitigations into UI that is both elegant and validated.',
  ],
};

// Each project drives both an HTML card AND a 3D screen in the canvas.
// Colors are sampled to feel like real product screenshots.
export const PROJECTS = [
  {
    id: 'oncology-touchscreen',
    company: 'McKesson',
    title: 'Oncology Touchscreen Order Entry',
    blurb: 'Redesigned treatment-plan order entry for touch and mouse input. Cut clicks-to-submit from 14 → 8 and reduced QA-flagged order-entry errors by 42%.',
    tags: ['Touchscreen UI', 'IEC 62366-1', 'Clinical Workflow'],
    metric: '−42% errors',
    palette: { bg: '#0f1c2e', surface: '#1a2b45', accent: '#4a9eff', text: '#e8f0ff' },
  },
  {
    id: 'alarm-states',
    company: 'McKesson',
    title: 'Connected Care Alarm-State Library',
    blurb: 'Reusable alarm and notification components for connected clinical devices. Defined visual hierarchy and ARIA live-region behavior aligned with IEC 62366-1 risk mitigations.',
    tags: ['Design System', 'Accessibility', 'Connected Devices'],
    metric: '14 components',
    palette: { bg: '#1a0e0e', surface: '#2d1717', accent: '#ff5b4a', text: '#ffe8e3' },
  },
  {
    id: 'trial-matching',
    company: 'McKesson · Genospace',
    title: 'Clinical Trial Matching Workflow',
    blurb: 'Touch-optimized trial screening interface integrated with Genospace. Reduced screening task time from 9 min → 5 min 20 sec across 18 moderated sessions.',
    tags: ['Workflow UX', 'Usability Testing', 'Healthcare IT'],
    metric: '−41% task time',
    palette: { bg: '#0a1a14', surface: '#13291f', accent: '#3ecf8e', text: '#e0f5ec' },
  },
  {
    id: 'crm-pipeline',
    company: 'Zoho',
    title: 'CRM Pipeline Workspace',
    blurb: 'Restructured filter, bulk-edit, and detail-pane interactions. Clicks-to-complete on a common triage task dropped 18 → 11. SUS lifted from 68 → 82.',
    tags: ['Enterprise SaaS', 'Data Density', 'Design System'],
    metric: 'SUS 68 → 82',
    palette: { bg: '#fdfbf7', surface: '#ffffff', accent: '#c45a3e', text: '#1a1a1a' },
  },
  {
    id: 'patient-onboarding',
    company: 'Practo',
    title: 'Consumer Health App Onboarding',
    blurb: 'Simplified OTP and profile-setup steps on the Android consumer app. Reduced sign-up funnel drop-off by 12% across 30M+ users.',
    tags: ['Mobile UX', 'Onboarding', 'A/B Testing'],
    metric: '−12% drop-off',
    palette: { bg: '#0e1620', surface: '#1a2536', accent: '#7c6cff', text: '#e6e9f5' },
  },
];

export const SKILLS = [
  { group: 'Design', items: ['Figma', 'Sketch', 'Adobe XD', 'Axure', 'ProtoPie', 'Framer'] },
  { group: 'Research & HF', items: ['Heuristic Reviews', 'Usability Testing', 'UFMEA Inputs', 'Task Analysis', 'Use-Error Analysis'] },
  { group: 'Standards', items: ['IEC 62366-1', 'FDA Human Factors', 'WCAG 2.2 AA', 'Section 508', 'HIPAA'] },
  { group: 'Front-End', items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind', 'ARIA'] },
  { group: 'Systems', items: ['Tokens', 'Storybook', 'Variants', 'Dark-mode Parity'] },
  { group: 'Domains', items: ['Medical Devices', 'Clinical SaaS', 'Connected Care', 'Consumer Health'] },
];

export const EXPERIENCE = [
  { company: 'McKesson Corporation', role: 'UI/UX Engineer', period: 'Jul 2025 — Present', location: 'Irving, TX' },
  { company: 'Zoho Corporation', role: 'UI/UX Designer', period: 'Mar 2022 — May 2023', location: 'Chennai, India' },
  { company: 'Practo Technologies', role: 'UI/UX Design Intern', period: 'Jul 2021 — Feb 2022', location: 'Bangalore, India' },
];
