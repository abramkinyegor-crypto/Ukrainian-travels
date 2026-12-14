import { useState } from 'react';
import { ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { LANDMARKS, type Landmark, type PageId } from '../data/travelData';
import { MediaFrame } from './MediaFrame';

interface InteractiveMapProps {
  onNavigate: (page: PageId, landmarkId?: string) => void;
  onOpenLightbox: (landmark: Landmark) => void;
}

export function InteractiveMap({ onNavigate, onOpenLightbox }: InteractiveMapProps) {
  const [scope, setScope] = useState<'ukraine' | 'world'>('ukraine');
  const scopedLandmarks = LANDMARKS.filter((item) => item.scope === scope);
  const [selectedId, setSelectedId] = useState<string>('kyiv-sophia');

  const activeLandmark =
    scopedLandmarks.find((item) => item.id === selectedId) ?? scopedLandmarks[0];

  const handleScopeChange = (nextScope: 'ukraine' | 'world') => {
    setScope(nextScope);
    const first = LANDMARKS.find((item) => item.scope === nextScope);
    if (first) {
      setSelectedId(first.id);
    }
  };

  return (
    <section
      id="interactive-map"
      aria-labelledby="map-section-title"
      className="border-t border-slate-200 bg-slate-50/70 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wider text-blue-800 uppercase">
              Інтерактивна картографія
            </p>
            <h2
              id="map-section-title"
              className="mt-2 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
            >
              Туристична карта України та світу
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
              Оберіть позначку на карті, щоб переглянути координати, історичну довідку та офіційний ресурс пам’ятки.
            </p>
          </div>

          {/* Interactive Map Mode Switcher */}
          <div
            role="tablist"
            aria-label="Режим карти"
            className="inline-flex shrink-0 self-start rounded-lg border border-slate-200 bg-white p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={scope === 'ukraine'}
              onClick={() => handleScopeChange('ukraine')}
              className={`whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-blue-700 ${
                scope === 'ukraine'
                  ? 'bg-blue-800 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Карта України ({LANDMARKS.filter((l) => l.scope === 'ukraine').length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={scope === 'world'}
              onClick={() => handleScopeChange('world')}
              className={`whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-blue-700 ${
                scope === 'world'
                  ? 'bg-blue-800 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Карта світу ({LANDMARKS.filter((l) => l.scope === 'world').length})
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Map Canvas */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                <Compass className="h-4 w-4 text-blue-800" />
                {scope === 'ukraine'
                  ? 'Географічний контур України · 44°–52° N'
                  : 'Світовий туристичний атлас · Меридіани та паралелі'}
              </span>
              <span className="font-mono tabular-nums">
                {scopedLandmarks.length} позначок
              </span>
            </div>

            <div className="relative w-full overflow-hidden rounded-lg border border-slate-200 bg-[#F4F8FB]">
              {scope === 'ukraine' ? (
                <div className="relative aspect-[1000/660] w-full">
                  <svg
                    viewBox="0 0 1000 660"
                    role="img"
                    aria-label="Інтерактивна карта туристичних пам'яток України"
                    className="h-full w-full"
                  >
                    {/* Coordinate Graticule */}
                    {[132, 264, 396, 528].map((y) => (
                      <line key={`h-${y}`} x1="0" y1={y} x2="1000" y2={y} stroke="#DCE6F0" strokeWidth="1" />
                    ))}
                    {[200, 400, 600, 800].map((x) => (
                      <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="660" stroke="#DCE6F0" strokeWidth="1" />
                    ))}

                    {/* Black Sea & Sea of Azov subtle wash */}
                    <path
                      d="M420 565 Q520 520 605 565 Q690 615 785 520 L860 500 L1000 500 L1000 660 L380 660 Z"
                      fill="#E1EDF7"
                    />
                    <text x="485" y="615" className="fill-slate-400 text-[12px] font-serif italic">
                      Чорне море
                    </text>
                    <text x="775" y="555" className="fill-slate-400 text-[11px] font-serif italic">
                      Азовське море
                    </text>

                    {/* Ukraine Mainland & Crimea Silhouette */}
                    <path
                      d="M140 120 L280 130 L460 145 L560 75 L690 115 L750 175 L820 215 L930 305 L920 395 L845 470 L770 505 L705 510 L635 535 L685 552 L735 592 L715 622 L635 642 L585 602 L605 555 L565 520 L525 488 L470 555 L430 580 L435 515 L385 425 L310 370 L245 385 L185 380 L105 365 L85 330 L135 225 Z"
                      fill="#FFFFFF"
                      stroke="#64748B"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />

                    {/* Carpathian Range Subtle Relief */}
                    <path
                      d="M130 310 Q180 345 245 368"
                      fill="none"
                      stroke="#CBD5E1"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                    <text x="115" y="405" className="fill-slate-400 text-[11px] font-sans">
                      Карпати
                    </text>

                    {/* Dnipro River */}
                    <path
                      d="M495 130 Q518 175 525 208 Q570 265 620 310 Q680 355 700 396 Q670 455 595 505"
                      fill="none"
                      stroke="#60A5FA"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <text x="580" y="255" className="fill-blue-400 text-[11px] font-serif italic">
                      р. Дніпро
                    </text>
                  </svg>

                  {/* Interactive Landmarks Overlay */}
                  {scopedLandmarks.map((landmark, index) => {
                    const isSelected = landmark.id === activeLandmark.id;
                    return (
                      <button
                        key={landmark.id}
                        type="button"
                        onClick={() => setSelectedId(landmark.id)}
                        style={{ left: `${landmark.mapX}%`, top: `${landmark.mapY}%` }}
                        aria-label={`Обрати на карті: ${landmark.title}`}
                        aria-pressed={isSelected}
                        className={`group absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-full border px-2 py-1 text-xs font-semibold transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                          isSelected
                            ? 'z-20 scale-110 border-blue-900 bg-blue-800 text-white shadow-md'
                            : 'z-10 border-slate-300 bg-white/95 text-slate-800 hover:z-20 hover:scale-105 hover:border-blue-700'
                        }`}
                      >
                        <span className="font-mono tabular-nums text-[11px]">
                          0{index + 1}
                        </span>
                        <span className="hidden sm:inline whitespace-nowrap">
                          {landmark.title.split(' ')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="relative aspect-[1000/520] w-full">
                  <svg
                    viewBox="0 0 1000 520"
                    role="img"
                    aria-label="Інтерактивна карта цікавих місць світу"
                    className="h-full w-full"
                  >
                    {/* Latitude & Longitude Grid */}
                    {[104, 208, 260, 312, 416].map((y) => (
                      <line
                        key={`wy-${y}`}
                        x1="0"
                        y1={y}
                        x2="1000"
                        y2={y}
                        stroke={y === 260 ? '#B6CBE0' : '#DCE6F0'}
                        strokeWidth={y === 260 ? '1.2' : '1'}
                        strokeDasharray={y === 260 ? '4 4' : undefined}
                      />
                    ))}
                    {[166, 333, 500, 666, 833].map((x) => (
                      <line key={`wx-${x}`} x1={x} y1="0" x2={x} y2="520" stroke="#DCE6F0" strokeWidth="1" />
                    ))}

                    {/* Simplified Continents Silhouette */}
                    {/* North America */}
                    <path
                      d="M70 95 L195 75 L275 110 L265 170 L215 215 L195 250 L165 235 L130 190 L85 155 Z"
                      fill="#FFFFFF"
                      stroke="#64748B"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                    {/* South America */}
                    <path
                      d="M235 265 L310 275 L350 325 L325 405 L280 465 L255 435 L250 345 Z"
                      fill="#FFFFFF"
                      stroke="#64748B"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                    {/* Europe */}
                    <path
                      d="M445 145 L485 100 L560 95 L590 135 L560 175 L495 175 L460 165 Z"
                      fill="#FFFFFF"
                      stroke="#64748B"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                    {/* Africa */}
                    <path
                      d="M455 190 L555 185 L605 245 L580 345 L535 415 L495 360 L475 275 L445 235 Z"
                      fill="#FFFFFF"
                      stroke="#64748B"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                    {/* Asia */}
                    <path
                      d="M580 105 L785 85 L885 135 L860 205 L790 250 L690 255 L625 235 L585 185 Z"
                      fill="#FFFFFF"
                      stroke="#64748B"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                    {/* Japan archipelago */}
                    <path
                      d="M840 165 L858 175 L848 205 L834 195 Z"
                      fill="#FFFFFF"
                      stroke="#64748B"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                    {/* Australia */}
                    <path
                      d="M775 340 L865 345 L880 410 L815 430 L765 395 Z"
                      fill="#FFFFFF"
                      stroke="#64748B"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />

                    <text x="18" y="253" className="fill-slate-400 text-[10px] font-mono">
                      0° Екватор
                    </text>
                  </svg>

                  {/* Interactive Landmarks Overlay */}
                  {scopedLandmarks.map((landmark, index) => {
                    const isSelected = landmark.id === activeLandmark.id;
                    return (
                      <button
                        key={landmark.id}
                        type="button"
                        onClick={() => setSelectedId(landmark.id)}
                        style={{ left: `${landmark.mapX}%`, top: `${landmark.mapY}%` }}
                        aria-label={`Обрати на карті: ${landmark.title}`}
                        aria-pressed={isSelected}
                        className={`group absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-full border px-2 py-1 text-xs font-semibold transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                          isSelected
                            ? 'z-20 scale-110 border-blue-900 bg-blue-800 text-white shadow-md'
                            : 'z-10 border-slate-300 bg-white/95 text-slate-800 hover:z-20 hover:scale-105 hover:border-blue-700'
                        }`}
                      >
                        <span className="font-mono tabular-nums text-[11px]">
                          0{index + 1}
                        </span>
                        <span className="hidden sm:inline whitespace-nowrap">
                          {landmark.title.split(' ')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Quick Location Index Strip */}
            <div className="mt-4 flex flex-wrap gap-2">
              {scopedLandmarks.map((landmark, index) => {
                const isSelected = landmark.id === activeLandmark.id;
                return (
                  <button
                    key={landmark.id}
                    type="button"
                    onClick={() => setSelectedId(landmark.id)}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs transition-colors ${
                      isSelected
                        ? 'border-blue-800 bg-blue-50 font-semibold text-blue-900'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                    }`}
                  >
                    <span className="font-mono tabular-nums text-[11px] text-slate-400">
                      0{index + 1}
                    </span>
                    <span className="whitespace-nowrap">{landmark.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Landmark Inspector Panel */}
          <aside className="lg:col-span-5 flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div>
              <MediaFrame
                landmark={activeLandmark}
                aspectClass="aspect-[16/10]"
                onOpenLightbox={onOpenLightbox}
              />

              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1 font-medium text-blue-800">
                    <MapPin className="h-3.5 w-3.5" />
                    {activeLandmark.location}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{activeLandmark.coordinates}</span>
                </div>

                <h3 className="mt-3 font-serif text-2xl font-semibold text-slate-900">
                  {activeLandmark.title}
                </h3>

                <p className="mt-1 text-xs font-medium text-slate-500">
                  {activeLandmark.establishedOrElevation}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  {activeLandmark.description}
                </p>

                <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4 text-xs">
                  <div>
                    <dt className="text-slate-500">Найкращий сезон</dt>
                    <dd className="mt-0.5 font-medium text-slate-900">{activeLandmark.bestSeason}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Розділ путівника</dt>
                    <dd className="mt-0.5 font-medium text-slate-900">
                      {activeLandmark.scope === 'ukraine' ? 'Україна туристична' : 'Цікаві місця світу'}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/60 px-6 py-4">
              <button
                type="button"
                onClick={() =>
                  onNavigate(
                    activeLandmark.scope === 'ukraine' ? 'ukraine' : 'world',
                    activeLandmark.id
                  )
                }
                className="whitespace-nowrap rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-blue-700"
              >
                Відкрити у каталозі
              </button>

              <a
                href={activeLandmark.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-blue-800 hover:underline"
              >
                <span>Офіційний сайт</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
