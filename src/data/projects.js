// Featured projects, taken from the resume. `accent` drives the colour theme
// of each project's visual. No public repo or demo links were provided, so
// none are listed — add `links: { github, demo }` to show buttons in the modal.
export const projects = [
  {
    id: 'pharmacovigilance',
    index: '01',
    title: 'Pharmacovigilance Workflow Application',
    category: 'Enterprise · Drug Safety',
    year: 'Ongoing',
    tech: ['React.js', 'Tailwind CSS', 'Python', 'REST APIs'],
    accent: '#ff4d1c',
    description:
      'Software supporting the drug safety process, where adverse event reports on medicines are collected, assessed and reported to regulators within defined timelines.',
    overview:
      'A workflow application for pharmacovigilance: adverse event reports on medicines are collected, assessed and reported to regulators within defined timelines. I work on the case workflow covering intake, validation, data entry, review and regulatory reporting.',
    challenges:
      'Drug safety work is bound by strict timelines and compliance requirements, so the application has to keep data accurate and every step traceable while staying usable for the people handling cases.',
    implementation:
      'I develop application features for the workflow using web technologies, with attention to data accuracy, traceability and compliance, and collaborate with the team from requirement understanding through development, delivery and product support.',
  },
  {
    id: 'rag-knowledge-assistant',
    index: '02',
    title: 'RAG Document Question Answering',
    category: 'AI · Retrieval',
    year: 'Ongoing',
    tech: ['Python', 'Embeddings', 'Vector Search', 'LLM Integration'],
    accent: '#b59bff',
    description:
      'A Retrieval-Augmented Generation workflow that answers user questions from source documents by combining document retrieval with LLM generation.',
    overview:
      'A workflow that answers questions from source documents instead of general knowledge alone: relevant passages are retrieved first, then combined with the question so the LLM can respond from the documents.',
    challenges:
      'Answer quality depends on retrieval. Long documents have to be split into smaller, context-preserving chunks so the right passages come back, and answers need to be checked against the retrieved source content.',
    implementation:
      'Documents are ingested, their text extracted, cleaned and normalized, then chunked and converted to embeddings stored in a vector index or database. A question is processed, the most relevant chunks are retrieved semantically, and the question plus those passages go to the LLM. Answers are reviewed against the sources, returning supporting information where available.',
  },
];

export default projects;
