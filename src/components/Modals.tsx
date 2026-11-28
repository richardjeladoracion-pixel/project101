import { Download, ExternalLink, X } from 'lucide-react';
import { useEffect } from 'react';
import { CAPSTONE_DETAILS, CourseworkModule, PROFILE } from '../data/resumeData';
import { CourseworkVisual } from './CourseworkVisual';

interface CourseworkModalProps {
  module: CourseworkModule | null;
  onClose: () => void;
}

export function CourseworkModal({ module, onClose }: CourseworkModalProps) {
  useEffect(() => {
    if (!module) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [module, onClose]);

  if (!module) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="coursework-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#DCE3DF] bg-white p-6 sm:p-8 shadow-xl dark:border-[#233540] dark:bg-[#131F26]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono-tabular text-xs font-medium text-[#0B6E6E] dark:text-[#4FD1C5]">
              {module.index} · {module.categoryLabel}
            </p>
            <h3
              id="coursework-modal-title"
              className="mt-1 font-display text-2xl font-semibold text-[#112028] dark:text-[#EDF2F4]"
            >
              {module.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close coursework detail"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DCE3DF] text-[#4E6069] transition-colors hover:bg-[#F6F8F7] hover:text-[#112028] dark:border-[#233540] dark:text-[#9CB0B9] dark:hover:bg-[#1B2B34] dark:hover:text-[#EDF2F4] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5">
          <CourseworkVisual id={module.id} />
        </div>

        <p className="mt-5 text-[15px] leading-relaxed text-[#4E6069] dark:text-[#9CB0B9]">
          {module.summary}
        </p>

        <div className="mt-6 border-t border-[#DCE3DF] pt-5 dark:border-[#233540]">
          <h4 className="text-sm font-semibold text-[#112028] dark:text-[#EDF2F4]">
            {module.id === 'faithpoint-capstone'
              ? 'System Architecture & Implementation Highlights'
              : 'Key Activities & Competencies'}
          </h4>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#4E6069] dark:text-[#9CB0B9]">
            {module.details.map((detail) => (
              <li key={detail} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B6E6E] dark:bg-[#4FD1C5]" aria-hidden="true" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>

        {module.id === 'faithpoint-capstone' && (
          <>
            <div className="mt-6 border-t border-[#DCE3DF] pt-5 dark:border-[#233540]">
              <h4 className="text-sm font-semibold text-[#112028] dark:text-[#EDF2F4]">
                User Roles & Operational Scope
              </h4>
              <div className="mt-3 divide-y divide-[#DCE3DF] border-y border-[#DCE3DF] dark:divide-[#233540] dark:border-[#233540]">
                {CAPSTONE_DETAILS.userRoles.map((item) => (
                  <div key={item.role} className="py-2.5">
                    <p className="text-xs font-semibold text-[#112028] dark:text-[#EDF2F4]">
                      {item.role}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#4E6069] dark:text-[#9CB0B9]">
                      {item.scope}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-[#DCE3DF] pt-5 dark:border-[#233540]">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="text-sm font-semibold text-[#112028] dark:text-[#EDF2F4]">
                  ISO/IEC 25010:2011 Evaluation Results
                </h4>
                <p className="font-mono-tabular text-xs font-medium text-[#0B6E6E] dark:text-[#4FD1C5]">
                  Grand Mean: {CAPSTONE_DETAILS.grandMean} / 5.00 · {CAPSTONE_DETAILS.interpretation}
                </p>
              </div>
              <p className="mt-1 text-xs text-[#4E6069] dark:text-[#9CB0B9]">
                {CAPSTONE_DETAILS.respondentsSummary}
              </p>

              <div className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2 text-xs">
                {CAPSTONE_DETAILS.evaluationScores.map((row) => (
                  <div
                    key={row.criterion}
                    className="flex items-center justify-between border-b border-[#DCE3DF] py-1.5 dark:border-[#233540]"
                  >
                    <span className="text-[#4E6069] dark:text-[#9CB0B9]">{row.criterion}</span>
                    <span className="font-mono-tabular font-medium text-[#112028] dark:text-[#EDF2F4]">
                      {row.mean} · {row.rating}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE3DF] pt-5 dark:border-[#233540]">
          <p className="text-xs text-[#4E6069] dark:text-[#9CB0B9]">
            Tools: {module.tools.join(' · ')}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[#0B6E6E] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#085757] dark:bg-[#4FD1C5] dark:text-[#0C1419] dark:hover:bg-[#3BB9AE] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvPreviewModal({ open, onClose }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#DCE3DF] bg-white shadow-2xl dark:border-[#233540] dark:bg-[#131F26]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE3DF] px-5 py-4 dark:border-[#233540]">
          <div>
            <h3
              id="cv-modal-title"
              className="font-display text-lg font-semibold text-[#112028] dark:text-[#EDF2F4]"
            >
              Curriculum Vitae — {PROFILE.fullName}
            </h3>
            <p className="text-xs text-[#4E6069] dark:text-[#9CB0B9]">
              Original PDF Document · {PROFILE.email}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.cvPdfUrl}
              download="Richard_Jel_Adoracion_CV.pdf"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#0B6E6E] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#085757] whitespace-nowrap shrink-0 dark:bg-[#4FD1C5] dark:text-[#0C1419] dark:hover:bg-[#3BB9AE]"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </a>
            <a
              href={PROFILE.cvPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#DCE3DF] px-3.5 py-2 text-sm font-medium text-[#112028] transition-colors hover:bg-[#F6F8F7] whitespace-nowrap shrink-0 dark:border-[#233540] dark:text-[#EDF2F4] dark:hover:bg-[#1B2B34]"
            >
              <ExternalLink className="h-4 w-4" />
              Open Tab
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCE3DF] text-[#4E6069] transition-colors hover:bg-[#F6F8F7] hover:text-[#112028] dark:border-[#233540] dark:text-[#9CB0B9] dark:hover:bg-[#1B2B34] dark:hover:text-[#EDF2F4] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[#E9EEF2] dark:bg-[#0C1419]">
          <iframe
            src={PROFILE.cvPdfUrl}
            title="Richard Jel B. Adoracion Curriculum Vitae PDF"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
