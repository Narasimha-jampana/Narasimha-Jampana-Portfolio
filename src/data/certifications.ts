export interface CertificationItem {
  title: string;
  issuer?: string;
  url: string;
}

export const certifications: CertificationItem[] = [
  {
    title: 'Internet of Things (IoT)',
    issuer: 'NPTEL',
    url: 'https://drive.google.com/file/d/1hnyxxJ6ocFI8vaXLJ0FetJzC4kOD-V18/view',
  },
  {
    title: 'Generative AI Tools',
    url: 'https://drive.google.com/file/d/1-ZZLaDoT7zR_bcBvBdtauz3CSoDAUW-8/view?usp=sharing',
  },
  {
    title: 'MongoDB',
    url: 'https://www.credly.com/badges/b4cf5edc-d59c-4629-be39-c1b87425587d/print',
  },
];
