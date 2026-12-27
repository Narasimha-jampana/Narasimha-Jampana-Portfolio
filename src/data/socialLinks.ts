export interface SocialLink {
  id: 'github' | 'linkedin' | 'leetcode' | 'hackerrank' | 'email';
  label: string;
  actionLabel: string;
  url: string;
  external: boolean;
}

export const socialLinks: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    actionLabel: 'Explore GitHub',
    url: 'https://github.com/Narasimha-Jampana',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    actionLabel: 'Connect on LinkedIn',
    url: 'https://www.linkedin.com/in/subba-narasimha-reddy-jampana-a059b6343/',
    external: true,
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    actionLabel: 'View LeetCode',
    url: 'https://leetcode.com/u/Narasimha-jampana/',
    external: true,
  },
  {
    id: 'hackerrank',
    label: 'HackerRank',
    actionLabel: 'View HackerRank',
    url: 'https://www.hackerrank.com/profile/Narasimha_J',
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    actionLabel: 'Email Me',
    url: 'mailto:narasimhajampana12@gmail.com',
    external: false,
  },
];
