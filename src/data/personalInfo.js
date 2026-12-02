// ---------------------------------------------------------------------------
// Personal information — the single source of truth for identity & contact.
// Content is taken from the latest resume (Sanjay_V_Resume.pdf).
// ---------------------------------------------------------------------------

export const personalInfo = {
  name: 'Sanjay V',
  firstName: 'Sanjay',
  lastName: 'V',
  initials: 'SV',
  title: 'Software Engineer',
  subtitle: 'React & Python Developer · RAG / LLM Workflows',
  // Rotating role label in the hero.
  roles: [
    'Software Engineer',
    'React Developer',
    'Python Developer',
    'RAG Engineer',
    'Problem Solver',
  ],
  quote:
    'I build responsive, reusable web applications with React and Python, and I’m exploring RAG and LLM workflows that answer from real documents.',
  aboutHeading: 'A little about me.',
  about:
    "I'm a Software Engineer based in Trichy, Tamil Nadu, with about 1 year and 10 months of experience building web applications with React.js, JavaScript and Python. I enjoy responsive interfaces, reusable components, REST API integration and the backend and database work behind them. Right now I'm working on a pharmacovigilance (drug safety) workflow application and on Retrieval-Augmented Generation workflows for document-based question answering.",
  // Animated statistics in the About section. The count-up parses the trailing
  // "+" from `value`, so keep that format for any "plus" figures.
  stats: [
    { label: 'Years of experience', value: '1.8+' },
    { label: 'Professional roles', value: '3' },
    { label: 'Active projects', value: '2' },
  ],
  // "Now" block rendered in the About section (and the hero card, item 0).
  currently: [
    'A drug-safety (pharmacovigilance) workflow app at Zonoz',
    'RAG workflows for document-based question answering',
    'Learning and applying new LLM technologies',
  ],
  languages: ['English', 'Tamil', 'Hindi'],
  city: 'Trichy, India',
  location: 'Trichy, Tamil Nadu, India',
  availability: 'Available for work',
  email: 'sanjayven70@gmail.com',
  social: {
    github: 'https://github.com/sanjayvenkat15',
    linkedin: 'https://www.linkedin.com/in/sanjay-v1/',
    resume: '/resume.pdf',
  },
};

export default personalInfo;
