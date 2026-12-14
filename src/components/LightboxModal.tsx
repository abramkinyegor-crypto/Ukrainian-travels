import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { Landmark } from '../data/travelData';

interface LightboxModalProps {
  landmark: Landmark | null;
  onClose: () => void;
}

export function LightboxModal({ landmark, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!landmark) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [landmark, onClose]);

  if (!landmark || !landmark.imageUrl) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl overflow-hidden rounded-xl bg-white shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрити перегляд"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/80 text-white transition-colors hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="bg-slate-900">
          <img
            src={landmark.imageUrl}
            alt={landmark.imageCaption || landmark.title}
            referrerPolicy="no-referrer"
            className="max-h-[70vh] w-full object-contain"
          />
        </div>

        <div className="flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-mono text-slate-500">
              {landmark.location} · {landmark.coordinates}
            </p>
            <h3 id="lightbox-title" className="mt-1 font-serif text-2xl font-semibold text-slate-900">
              {landmark.title}
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              {landmark.imageCaption} — створено для сайту «Подорожуємо».
            </p>
          </div>

          <a
            href={landmark.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-900 hover:bg-slate-50"
          >
            <span>{landmark.officialLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
