import { Code2, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { SocialLink } from '@/data/socialLinks';

interface SocialIconProps {
  id: SocialLink['id'];
  className?: string;
}

export function SocialIcon({ id, className = 'h-4 w-4' }: SocialIconProps) {
  switch (id) {
    case 'github':
      return <Github className={className} aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className={className} aria-hidden="true" />;
    case 'leetcode':
      return <Code2 className={className} aria-hidden="true" />;
    case 'hackerrank':
      return <Terminal className={className} aria-hidden="true" />;
    case 'email':
      return <Mail className={className} aria-hidden="true" />;
  }
}
