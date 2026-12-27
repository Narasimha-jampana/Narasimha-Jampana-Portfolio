import { useRef, useState } from 'react';
import { ExternalLink, Eye, FileText } from 'lucide-react';
import { profile } from '@/data/profile';
import { resumeConfig } from '@/data/resumeConfig';
import { ResumeDownload } from '@/components/ResumeDownload';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export function Resume() {
  const [previewOpen, setPreviewOpen] = useState(false);
  const viewBtnRef = useRef<HTMLButtonElement | null>(null);

  const handleOpenChange = (open: boolean) => {
    setPreviewOpen(open);
    if (!open) {
      setTimeout(() => viewBtnRef.current?.focus(), 0);
    }
  };

  return (
    <section id="resume" className="scroll-mt-20 border-t border-border py-14 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-primary">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground">
                  Resume
                </h2>
                <p className="mt-1 text-sm text-muted-foreground sm:text-base">
                  {profile.resumeDescription}
                </p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  PDF ({resumeConfig.fileSizeLabel})
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                ref={viewBtnRef}
                type="button"
                onClick={() => setPreviewOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>View Resume</span>
              </button>

              <ResumeDownload
                label="Download PDF"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* On-demand Accessible PDF Preview Dialog */}
      <Dialog open={previewOpen} onOpenChange={handleOpenChange}>
        <DialogContent className="max-w-4xl border-border bg-card p-4 sm:p-6">
          <DialogHeader>
            <DialogTitle className="font-heading text-lg font-bold text-foreground">
              {profile.fullName} — Resume
            </DialogTitle>
            <DialogDescription className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <span>{resumeConfig.fileName} ({resumeConfig.fileSizeLabel})</span>
              <span className="flex items-center gap-3">
                <a
                  href={resumeConfig.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                >
                  <span>Open in New Tab</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <ResumeDownload
                  label="Download PDF"
                  className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                />
              </span>
            </DialogDescription>
          </DialogHeader>

          <div className="mt-2 overflow-hidden rounded-lg border border-border bg-surface">
            <object
              data={resumeConfig.url}
              type="application/pdf"
              aria-label="Resume PDF Preview"
              className="h-[70vh] w-full"
            >
              <div className="p-8 text-center text-sm text-muted-foreground">
                <p>Inline PDF preview is not supported in this browser.</p>
                <div className="mt-4 flex flex-wrap justify-center gap-3">
                  <a
                    href={resumeConfig.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
                  >
                    <span>Open in New Tab</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <ResumeDownload
                    label="Download PDF"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted"
                  />
                </div>
              </div>
            </object>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
