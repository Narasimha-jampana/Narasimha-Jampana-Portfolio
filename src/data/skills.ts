export interface SkillCategory {
  title: string;
  items: {
    name: string;
    note?: string;
    projectRef?: string;
  }[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming Languages',
    items: [
      { name: 'Python', note: 'Primary' },
      { name: 'Java' },
      { name: 'JavaScript' },
      { name: 'TypeScript' },
    ],
  },
  {
    title: 'Frontend Development',
    items: [
      { name: 'HTML5', projectRef: 'BMart' },
      { name: 'CSS3', projectRef: 'Me Store, BMart' },
      { name: 'React.js', projectRef: 'Me Store' },
      { name: 'Vite', projectRef: 'Me Store' },
    ],
  },
  {
    title: 'Backend Development',
    items: [
      { name: 'Python', projectRef: 'Me Store Backend, AI Code Converter' },
      { name: 'FastAPI', projectRef: 'Me Store Backend' },
      { name: 'REST APIs', projectRef: 'Me Store Backend' },
      { name: 'SQLAlchemy', projectRef: 'Me Store Backend' },
      { name: 'Pydantic', projectRef: 'Me Store Backend' },
    ],
  },
  {
    title: 'Databases',
    items: [
      { name: 'SQL' },
      { name: 'PostgreSQL', projectRef: 'Me Store Backend' },
      { name: 'Cloud Firestore', projectRef: 'Me Store' },
      { name: 'Firebase', projectRef: 'Me Store, AI Code Converter, BMart' },
    ],
  },
  {
    title: 'Cloud & Authentication',
    items: [
      { name: 'Firebase Hosting', projectRef: 'Me Store, AI Code Converter, BMart' },
      { name: 'Firebase Authentication', projectRef: 'Me Store' },
      { name: 'JSON Web Tokens (JWT)', projectRef: 'Me Store Backend' },
    ],
  },
  {
    title: 'Python Libraries',
    items: [
      { name: 'NumPy' },
      { name: 'Pandas' },
      { name: 'Matplotlib' },
      { name: 'Seaborn' },
      { name: 'Scikit-learn', note: 'Basic' },
    ],
  },
  {
    title: 'Problem Solving',
    items: [
      { name: 'Data Structures' },
      { name: 'Algorithms' },
      { name: 'Object-Oriented Programming' },
    ],
  },
  {
    title: 'Developer & AI Tools',
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Visual Studio Code' },
      { name: 'Google Antigravity' },
    ],
  },
];
