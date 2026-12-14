import { useState } from 'react';
import { Maximize2, Compass } from 'lucide-react';
import type { Landmark } from '../data/travelData';

interface MediaFrameProps {
  landmark: Landmark;
  aspectClass?: string;
  onOpenLightbox?: (landmark: Landmark) => void;
}

function LandmarkIllustration({ motif, title }: { motif?: Landmark['svgMotif']; title: string }) {
  return (
    <div className="relative h-full w-full bg-slate-100 flex flex-col items-center justify-center p-6 text-slate-700 overflow-hidden select-none">
      {/* Subtle cartographic coordinate grid */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-40"
        viewBox="0 0 400 300"
        fill="none"
      >
        <defs>
          <pattern id={`grid-${motif || 'default'}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" stroke="#CBD5E1" strokeWidth="0.75" />
          </pattern>
        </defs>
        <rect width="400" height="300" fill={`url(#grid-${motif || 'default'})`} />
      </svg>

      {/* Architectural / topographic vector plate */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-[240px]">
        {motif === 'synevyr' && (
          <svg viewBox="0 0 220 140" className="w-full h-32 text-blue-900" fill="none">
            <path d="M10 110 C55 95, 95 120, 145 102 C175 92, 195 105, 210 110" stroke="currentColor" strokeWidth="1.5" />
            <ellipse cx="110" cy="84" rx="76" ry="26" stroke="#1D4ED8" strokeWidth="1.5" fill="#DBEAFE" fillOpacity="0.45" />
            <ellipse cx="110" cy="84" rx="52" ry="16" stroke="#1D4ED8" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="110" cy="84" r="7" fill="#1E3A8A" />
            <path d="M25 65 L65 25 L95 55 L130 18 L175 60 L195 45 L210 68" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}

        {motif === 'khortytsia' && (
          <svg viewBox="0 0 220 140" className="w-full h-32 text-slate-900" fill="none">
            <path d="M15 70 C50 28, 165 28, 205 70 C165 112, 50 112, 15 70 Z" stroke="#1D4ED8" strokeWidth="1.5" fill="#EFF6FF" />
            <path d="M45 70 C75 45, 145 45, 175 70 C145 95, 75 95, 45 70 Z" stroke="currentColor" strokeWidth="1.4" fill="#F8FAFC" />
            <path d="M85 68 L95 46 L105 68 M115 68 L125 42 L135 68" stroke="#1E40AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="75" y1="74" x2="145" y2="74" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        )}

        {motif === 'colosseum' && (
          <svg viewBox="0 0 220 140" className="w-full h-32 text-slate-900" fill="none">
            <path d="M30 110 H190" stroke="currentColor" strokeWidth="1.6" />
            <path d="M40 110 V45 C40 38, 130 32, 180 58 V110" stroke="currentColor" strokeWidth="1.6" fill="#FFFFFF" />
            <line x1="40" y1="70" x2="180" y2="70" stroke="currentColor" strokeWidth="1.2" />
            <line x1="40" y1="90" x2="180" y2="90" stroke="currentColor" strokeWidth="1.2" />
            {[54, 78, 102, 126, 150].map((x) => (
              <g key={x}>
                <path d={`M${x} 110 V98 A6 6 0 0 1 ${x + 12} 98 V110`} stroke="#1E40AF" strokeWidth="1.3" />
                <path d={`M${x} 90 V78 A6 6 0 0 1 ${x + 12} 78 V90`} stroke="#1E40AF" strokeWidth="1.3" />
              </g>
            ))}
          </svg>
        )}

        {motif === 'mont-saint-michel' && (
          <svg viewBox="0 0 220 140" className="w-full h-32 text-slate-900" fill="none">
            <path d="M15 112 Q110 104 205 112" stroke="#1D4ED8" strokeWidth="1.5" />
            <path d="M25 122 Q110 115 195 122" stroke="#93C5FD" strokeWidth="1.2" />
            <path d="M55 110 L70 72 L95 62 L110 20 L125 62 L152 75 L165 110 Z" stroke="currentColor" strokeWidth="1.5" fill="#FFFFFF" />
            <line x1="110" y1="12" x2="110" y2="22" stroke="#1E40AF" strokeWidth="1.5" />
            <rect x="82" y="82" width="56" height="28" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        )}

        {motif === 'kyoto' && (
          <svg viewBox="0 0 220 140" className="w-full h-32 text-slate-900" fill="none">
            <line x1="25" y1="114" x2="195" y2="114" stroke="currentColor" strokeWidth="1.5" />
            <path d="M72 114 V44 M148 114 V44" stroke="#1E40AF" strokeWidth="2.5" />
            <path d="M52 44 Q110 54 168 44" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M62 64 H158" stroke="currentColor" strokeWidth="2" />
            <line x1="110" y1="48" x2="110" y2="64" stroke="#1E40AF" strokeWidth="2" />
          </svg>
        )}

        {motif === 'yosemite' && (
          <svg viewBox="0 0 220 140" className="w-full h-32 text-slate-900" fill="none">
            <path d="M20 112 L62 32 L92 64 L128 24 L172 68 L200 112 Z" stroke="currentColor" strokeWidth="1.5" fill="#FFFFFF" />
            <path d="M128 24 V78" stroke="#1D4ED8" strokeWidth="1.5" strokeDasharray="3 2" />
            <path d="M18 112 H202" stroke="currentColor" strokeWidth="1.4" />
            <path d="M75 112 L82 90 L89 112 M155 112 L162 94 L169 112" stroke="#1E40AF" strokeWidth="1.3" />
          </svg>
        )}

        {(!motif || motif === 'lviv') && (
          <svg viewBox="0 0 220 140" className="w-full h-32 text-slate-900" fill="none">
            <line x1="25" y1="114" x2="195" y2="114" stroke="currentColor" strokeWidth="1.5" />
            <rect x="44" y="66" width="38" height="48" stroke="currentColor" strokeWidth="1.4" fill="#FFFFFF" />
            <rect x="92" y="34" width="36" height="80" stroke="currentColor" strokeWidth="1.6" fill="#FFFFFF" />
            <path d="M98 34 L110 14 L122 34 Z" stroke="#1E40AF" strokeWidth="1.5" fill="#DBEAFE" />
            <rect x="138" y="58" width="38" height="56" stroke="currentColor" strokeWidth="1.4" fill="#FFFFFF" />
            <circle cx="110" cy="54" r="6" stroke="#1E40AF" strokeWidth="1.4" />
          </svg>
        )}

        <span className="mt-2 text-xs font-mono tracking-wider text-slate-500 text-center">
          Архітектурно-картографічна схема · {title}
        </span>
      </div>
    </div>
  );
}

export function MediaFrame({ landmark, aspectClass = 'aspect-[4/3]', onOpenLightbox }: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (!landmark.imageUrl || failed) {
    return (
      <div className={`relative w-full overflow-hidden border-b border-slate-200 ${aspectClass}`}>
        <LandmarkIllustration motif={landmark.svgMotif} title={landmark.title} />
      </div>
    );
  }

  return (
    <div className={`group relative w-full overflow-hidden bg-slate-100 ${aspectClass}`}>
      <img
        src={landmark.imageUrl}
        alt={landmark.imageCaption || landmark.title}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
      {onOpenLightbox && (
        <button
          type="button"
          onClick={() => onOpenLightbox(landmark)}
          aria-label={`Збільшити фото: ${landmark.title}`}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-slate-900/80 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur-xs transition-opacity hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <Maximize2 className="h-3.5 w-3.5" />
          <span className="whitespace-nowrap">Переглянути</span>
        </button>
      )}
    </div>
  );
}

export function GenericImageFrame({
  src,
  alt,
  caption,
  aspectClass = 'aspect-video',
}: {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`flex flex-col items-center justify-center bg-slate-100 p-6 text-slate-500 ${aspectClass}`}>
        <Compass className="h-8 w-8 text-blue-800 mb-2" />
        <p className="text-xs font-medium text-center">{alt}</p>
      </div>
    );
  }

  return (
    <figure className="w-full h-full flex flex-col">
      <div className={`relative w-full overflow-hidden bg-slate-100 ${aspectClass}`}>
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      </div>
      {caption && (
        <figcaption className="mt-2 text-xs text-slate-500 italic">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
