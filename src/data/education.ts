export interface EducationItem {
  degree: string;
  specialization?: string;
  institution: string;
  location: string;
  timeline: string;
}

export const educationList: EducationItem[] = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    specialization: 'Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
    institution: 'Rajeev Gandhi Memorial College of Engineering and Technology (RGMCET)',
    location: 'Nandyal, Andhra Pradesh',
    timeline: 'Expected Graduation: March 2028',
  },
  {
    degree: 'Diploma in Computer Science and Engineering',
    institution: 'SVCM Polytechnic',
    location: 'Badvel, Andhra Pradesh',
    timeline: 'Completed: May 2025',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Montessori EM High School',
    location: 'Mydukur, Andhra Pradesh',
    timeline: 'Completed: May 2022',
  },
];

export const academicCoursework: string[] = [
  'Artificial Intelligence',
  'Machine Learning',
  'Natural Language Processing',
  'Computer Vision and Image Processing',
  'Object-Oriented Programming',
  'Database Management Systems',
  'Operating Systems',
  'Data Structures and Algorithms',
];
