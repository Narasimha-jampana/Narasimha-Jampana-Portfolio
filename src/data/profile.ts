import { resumeConfig } from '@/data/resumeConfig';

export const profile = {
  fullName: 'Subba Narasimha Reddy Jampana',
  shortName: 'Narasimha Jampana',
  initials: 'SNRJ',
  role: 'Full Stack Developer',
  primaryStack: ['Python', 'React.js', 'FastAPI', 'PostgreSQL'],
  availability: 'Open to Internship Opportunities',
  location: 'Andhra Pradesh, India',
  email: 'narasimhajampana12@gmail.com',
  websiteUrl: 'https://narasimha-jampana1.web.app/',
  resumePath: resumeConfig.url,
  resumeDownloadName: resumeConfig.fileName,
  portraitPath: '/photos/profile-portrait.jpg',
  portraitAlt: 'Portrait of Subba Narasimha Reddy Jampana',
  heroIntro:
    "I'm a Computer Science student specializing in AI and Machine Learning at RGMCET. I build web applications with React and Python, develop REST APIs with FastAPI and work with PostgreSQL and Firebase.",
  aboutParagraphs: [
    'My journey into software development began during my Diploma in Computer Science and Engineering. Today, I am pursuing a B.Tech in CSE with a specialization in Artificial Intelligence and Machine Learning at RGMCET.',
    'I enjoy understanding how frontend interfaces, backend services and databases work together. I build projects to strengthen my engineering skills and practise Data Structures and Algorithms through LeetCode and HackerRank.',
  ],
  interests: [
    'Exploring new AI tools',
    'Building side projects',
    'Listening to personal development podcasts',
  ],
  resumeDescription:
    'View or download my latest resume for a summary of my technical skills, projects and education.',
  contactHeading: "Let's Connect",
  contactSubtext:
    "I'm open to software development internships, entry-level opportunities and conversations about building useful software.",
} as const;
