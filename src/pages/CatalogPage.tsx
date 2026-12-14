import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Calendar, MapPin } from 'lucide-react';
import { LANDMARKS, type Landmark, type PageId } from '../data/travelData';
import { MediaFrame } from '../components/MediaFrame';

interface CatalogPageProps {
  scope: 'ukraine' | 'world';
  highlightedLandmarkId?: string | null;
  onNavigate: (page: PageId) => void;
  onOpenLightbox: (landmark: Landmark) => void;
}

export function CatalogPage({
  scope,
  highlightedLandmarkId,
  onNavigate,
  onOpenLightbox,
}: CatalogPageProps) {
  const allItems = LANDMARKS.filter((item) => item.scope === scope);
  const categories =
    scope === 'ukraine'
      ? ['Усі регіони', 'Захід і Карпати', 'Центр і Київ', 'Південь і Схід']
      : ['Усі континенти', 'Європа', 'Азія', 'Америка'];

  const [activeCategory, setActiveCategory] = useState<string>(categories[0]);

  useEffect(() => {
    setActiveCategory(categories[0]);
  }, [scope]);

  useEffect(() => {
    if (highlightedLandmarkId) {
      const target = document.getElementById(`landmark-${highlightedLandmarkId}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [highlightedLandmarkId]);

  const filteredItems =
    activeCategory === categories[0]
      ? allItems
      : allItems.filter((item) => item.regionCategory === activeCategory);

  const pageTitle = scope === 'ukraine' ? 'Україна туристична' : 'Цікаві місця світу';
  const pageIntro =
    scope === 'ukraine'
      ? 'Культурні й природні скарби нашої держави — від тисячолітньої архітектури Києва та неприступних подільських замків до високогірних полонин Карпат і степових островів Дніпра.'
      : 'Визначні пам’ятки людської цивілізації та природні чудеса з різних континентів, внесені до переліку Світової спадщини ЮНЕСКО.';

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
      {/* Page Header */}
      <header className="border-b border-slate-200 pb-8">
        <p className="text-xs font-semibold tracking-wider text-blue-800 uppercase">
          {scope === 'ukraine' ? 'Розділ 01 · Україна' : 'Розділ 02 · Світ'}
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          {pageTitle}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
          {pageIntro}
        </p>

        {/* Interactive Region Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Фільтр за регіоном"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1"
          >
            {categories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat)}
                  className={`whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-blue-700 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-xs tabular-nums text-slate-500">
            Показано об’єктів: {filteredItems.length}
          </span>
        </div>
      </header>

      {/* Editorial Landmark Cards */}
      <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
        {filteredItems.map((landmark, index) => {
          const isHighlighted = highlightedLandmarkId === landmark.id;
          const isLeadFullRow = filteredItems.length % 2 === 1 && index === 0;
          return (
            <article
              key={landmark.id}
              id={`landmark-${landmark.id}`}
              className={`flex flex-col justify-between overflow-hidden rounded-xl border bg-white transition-colors ${
                isLeadFullRow ? 'md:col-span-2' : ''
              } ${
                isHighlighted ? 'border-blue-800 ring-2 ring-blue-100' : 'border-slate-200'
              }`}
            >
              <div>
                <MediaFrame
                  landmark={landmark}
                  aspectClass={isLeadFullRow ? 'aspect-[16/9]' : 'aspect-[4/3]'}
                  onOpenLightbox={onOpenLightbox}
                />

                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono tabular-nums text-slate-400">
                      0{index + 1}
                    </span>
                    <span aria-hidden="true">/</span>
                    <span className="font-medium text-blue-800">{landmark.regionCategory}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{landmark.coordinates}</span>
                  </div>

                  <h2 className="mt-3 font-serif text-2xl font-semibold text-slate-900 sm:text-3xl">
                    {landmark.title}
                  </h2>

                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" />
                    <span>{landmark.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{landmark.establishedOrElevation}</span>
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-slate-700">
                    {landmark.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 bg-slate-50/60 px-6 py-4 text-xs">
                <span className="inline-flex items-center gap-1.5 text-slate-600">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  <span>Сезон: {landmark.bestSeason}</span>
                </span>

                <a
                  href={landmark.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-blue-800 hover:underline"
                >
                  <span>{landmark.officialLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      {/* Cross-Navigation Footer Callout */}
      <div className="mt-14 flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-serif text-xl font-semibold text-slate-900">
            Плануєте власну мандрівку?
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Перегляньте готові маршрути із зупинками по днях або перейдіть до інтерактивної карти.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('routes')}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
          >
            <span>Наші маршрути</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate(scope === 'ukraine' ? 'world' : 'ukraine')}
            className="whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            {scope === 'ukraine' ? 'Цікаві місця світу' : 'Україна туристична'}
          </button>
        </div>
      </div>
    </div>
  );
}
