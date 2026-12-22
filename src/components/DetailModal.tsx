import React from 'react';
import { X } from 'lucide-react';

interface DetailModalProps {
  open: boolean;
  onClose: () => void;
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  highlights?: string[];
  highlightLabel?: string;
}

export const DetailModal: React.FC<DetailModalProps> = ({
  open,
  onClose,
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  highlights,
  highlightLabel = 'Poin utama',
}) => {
  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E0B454]/25 bg-[#220A16] p-6 text-[#FAF6F0] shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup jendela detail"
          className="absolute right-4 top-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E0B454]/25 bg-[#14060D]/80 text-[#FAF6F0] transition-colors hover:border-[#E0B454] hover:text-[#E0B454] focus-visible:outline-2 focus-visible:outline-[#E0B454]"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="pr-12 text-xs font-medium tracking-wide text-[#E0B454]">{eyebrow}</p>
        <h3 id="modal-title" className="font-display mt-2 pr-12 text-2xl font-bold tracking-tight sm:text-3xl">
          {title}
        </h3>

        {image && (
          <div className="mt-5 overflow-hidden rounded-xl border border-[#E0B454]/15 bg-[#14060D]">
            <img
              src={image}
              alt={imageAlt || title}
              referrerPolicy="no-referrer"
              className="aspect-video w-full object-cover"
            />
          </div>
        )}

        <p className="mt-5 text-[15px] leading-relaxed text-[#D6C3B3]">{description}</p>

        {highlights && highlights.length > 0 && (
          <div className="mt-6 border-t border-[#E0B454]/15 pt-5">
            <p className="text-xs font-medium tracking-wide text-[#E0B454]">{highlightLabel}</p>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#FAF6F0]/90">
              {highlights.map((item, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="font-semibold tabular-nums text-[#E0B454]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-7 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg bg-[#E0B454] px-5 py-2.5 text-sm font-semibold text-[#14060D] transition-colors hover:bg-[#F0D28B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0B454]"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
