import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Compass, TrainFront } from 'lucide-react';
import { GENERATED_IMAGES, TRAVEL_ROUTES, type PageId } from '../data/travelData';
import { GenericImageFrame } from '../components/MediaFrame';

interface RoutesPageProps {
  onNavigate: (page: PageId, landmarkId?: string) => void;
}

export function RoutesPage({ onNavigate }: RoutesPageProps) {
  const [selectedRouteId, setSelectedRouteId] = useState<string>(TRAVEL_ROUTES[0].id);
  const selectedRoute =
    TRAVEL_ROUTES.find((route) => route.id === selectedRouteId) ?? TRAVEL_ROUTES[0];

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
      {/* Split Header */}
      <header className="grid grid-cols-1 items-stretch gap-10 border-b border-slate-200 pb-12 lg:grid-cols-12">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs font-semibold tracking-wider text-blue-800 uppercase">
            Розділ 03 · Планування подорожей
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Наші маршрути Україною та Європою
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Продумані подорожні маршрути на 2–5 днів із логічною послідовністю зупинок, рекомендованим транспортом і реальним таймінгом, щоб встигнути побачити головне без поспіху.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 h-full">
            <GenericImageFrame
              src={GENERATED_IMAGES.routesFlatlay}
              alt="Топографічна карта, компас і щоденник мандрівника для планування маршрутів"
              aspectClass="aspect-[16/9]"
            />
          </div>
        </div>
      </header>

      {/* Interactive Route Selector + Detailed Itinerary */}
      <section className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Route List */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <h2 className="font-serif text-2xl font-semibold text-slate-900">
            Оберіть напрямок
          </h2>

          {TRAVEL_ROUTES.map((route, index) => {
            const active = route.id === selectedRoute.id;
            return (
              <button
                key={route.id}
                type="button"
                onClick={() => setSelectedRouteId(route.id)}
                className={`rounded-xl border p-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-blue-700 ${
                  active
                    ? 'border-blue-800 bg-blue-50/50'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-mono tabular-nums">
                    Маршрут 0{index + 1} · {route.region}
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-slate-800">
                    {route.duration}
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-xl font-semibold text-slate-900">
                  {route.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600">
                  {route.distance} · {route.transport}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Route Details */}
        <div className="lg:col-span-7 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
            <img
              src={selectedRoute.imageUrl}
              alt={selectedRoute.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
              <span className="font-semibold text-blue-800">{selectedRoute.region}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{selectedRoute.duration}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{selectedRoute.distance}</span>
            </div>

            <h2 className="mt-3 font-serif text-3xl font-semibold text-slate-900">
              {selectedRoute.title}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              {selectedRoute.summary}
            </p>

            <div className="mt-5 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-700">
              <TrainFront className="h-4 w-4 shrink-0 text-blue-800" />
              <span>
                <strong>Рекомендований транспорт:</strong> {selectedRoute.transport}
              </span>
            </div>

            {/* Day-by-Day Stops */}
            <h3 className="mt-8 font-serif text-xl font-semibold text-slate-900">
              Програма за днями
            </h3>
            <ol className="mt-4 divide-y divide-slate-100 border-t border-b border-slate-100">
              {selectedRoute.stops.map((stop) => (
                <li key={stop.day} className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12">
                  <div className="sm:col-span-3 font-mono text-xs font-semibold text-blue-800">
                    {stop.day}
                  </div>
                  <div className="sm:col-span-9">
                    <p className="text-sm font-semibold text-slate-900">{stop.place}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{stop.details}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() =>
                  onNavigate(selectedRoute.targetPage, selectedRoute.featuredLandmarkId)
                }
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-800"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Переглянути ключову пам’ятку</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <a
                href="https://booking.uz.gov.ua"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-800 hover:underline"
              >
                <span>Перевірити квитки на Укрзалізниці</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
