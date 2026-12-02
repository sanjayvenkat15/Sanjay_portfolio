// Skills grouped by category, taken from the resume. No fake percentage
// ratings — just the stack.
export const skillCategories = [
  { id: 'programming', title: 'Programming', items: ['Python', 'JavaScript', 'PHP', 'Core Java', 'SQL'] },
  {
    id: 'frontend',
    title: 'Frontend',
    items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Design', 'Reusable Components'],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    items: ['Laravel', 'REST API Integration', 'JSON', 'MVC Architecture'],
  },
  { id: 'database', title: 'Databases', items: ['MySQL', 'MongoDB', 'SQL Server'] },
  {
    id: 'ai',
    title: 'AI / LLM',
    items: [
      'RAG',
      'Embeddings',
      'Semantic Retrieval',
      'Vector Search',
      'Prompt Context Assembly',
      'LLM Integration',
    ],
  },
  {
    id: 'tools',
    title: 'Practices & Tools',
    items: ['Git', 'GitHub', 'Debugging', 'Performance Optimization', 'Code Reviews', 'Testing'],
  },
];

export default skillCategories;
