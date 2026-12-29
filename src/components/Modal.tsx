import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  size?: 'md' | 'lg' | 'xl';
  children: ReactNode;
}

const SIZE_CLASSES = {
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
};

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  size = 'lg',
  children,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 bg-[#0B1D3A]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative w-full ${SIZE_CLASSES[size]} max-h-[min(90dvh,900px)] flex flex-col rounded-[24px] sm:rounded-3xl bg-white shadow-2xl border border-[#102A56]/10 overflow-hidden`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#102A56]/10 px-4 sm:px-6 py-4 sm:py-5 bg-white">
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-[#0B1D3A] leading-snug">{title}</h2>
            {subtitle && (
              <p className="mt-0.5 text-sm text-[#102A56]/65 truncate">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="shrink-0 rounded-lg p-2 text-[#102A56]/70 hover:bg-[#EAF6FF] hover:text-[#0B1D3A] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="overflow-y-auto overscroll-contain px-4 sm:px-6 py-5 sm:py-6 flex-1">{children}</div>
      </div>
    </div>
  );
}
