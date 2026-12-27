import { Download } from 'lucide-react';
import { resumeConfig } from '@/data/resumeConfig';

interface ResumeDownloadProps {
  label?: string;
  className?: string;
  onClick?: () => void;
}

export function ResumeDownload({
  label = 'Download Resume',
  className = '',
  onClick,
}: ResumeDownloadProps) {
  return (
    <a
      href={resumeConfig.url}
      download={resumeConfig.fileName}
      onClick={onClick}
      className={className}
    >
      <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
