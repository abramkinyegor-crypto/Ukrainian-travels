import { ArrowRight, ArrowUpRight, Compass, MapPin } from 'lucide-react';
import {
  GENERATED_IMAGES,
  LANDMARKS,
  type Landmark,
  type PageId,
} from '../data/travelData';
import { InteractiveMap } from '../components/InteractiveMap';
import { MediaFrame } from '../components/MediaFrame';

interface HomePageProps {
  onNavigate: (page: PageId, landmarkId?: string) => void;
  onOpenLightbox: (landmark: Landmark) => void;
}

export function HomePage({ onNavigate, onOpenLightbox }: HomePageProps) {
  const featuredLandmarks = [
    LANDMARKS.find((l) => l.id === 'kyiv-sophia'),
    LANDMARKS.find((l) => l.id === 'kamianets-fortress'),
    LANDMARKS.find((l) => l.id === 'machu-picchu'),
  ].filter((item): item is Landmark => Boolean(item));

  return (
    <div>
      {/* Editorial Split Hero */}
      <section className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-semibold tracking-wider text-blue-800 uppercase">
                Туристичний путівник · Україна та світ
              </p>

              <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl">
                Подорожуємо: відкриваємо історію, природу й маршрути
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600">
                Подорожі — це найкращий спосіб пізнати світ не зі сторінок підручників, а наживо: відчути масштаб давніх фортець Поділля, піднятися стежками Карпат і побачити пам’ятки цивілізацій від Рима до перуанських Анд.
              </p>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600">
                На цьому сайті зібрано перевірену інформацію про туристичні перлини України та світу, продумані маршрути для самостійних мандрівок, інтерактивну карту локацій і практичні поради для безпечної дороги.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('routes')}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-blue-800 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <span>Обрати маршрут</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('ukraine')}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-blue-700"
              >
                <span>Україна туристична</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="h-full flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
              <div className="relative flex-1 min-h-[280px] overflow-hidden">
                <img
                  src={GENERATED_IMAGES.carpathians}
                  alt="Гора Говерла та Чорногірський хребет в Українських Карпатах на світанку"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover lg:h-full"
                />
              </div>
              <figcaption className="border-t border-slate-200 bg-white px-4 py-3 text-xs text-slate-600">
                Чорногірський хребет та гора Говерла (2061 м) · Українські Карпати
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Summary Strip Below Hero Split */}
        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 md:grid-cols-4">
          <div className="bg-white p-5">
            <p className="font-mono text-2xl font-semibold tabular-nums text-slate-900">05</p>
            <p className="mt-1 text-xs font-medium text-slate-600">Тематичних сторінок сайту</p>
          </div>
          <div className="bg-white p-5">
            <p className="font-mono text-2xl font-semibold tabular-nums text-slate-900">11</p>
            <p className="mt-1 text-xs font-medium text-slate-600">Пам’яток на інтерактивній карті</p>
          </div>
          <div className="bg-white p-5">
            <p className="font-mono text-2xl font-semibold tabular-nums text-slate-900">04</p>
            <p className="mt-1 text-xs font-medium text-slate-600">Готові подорожні маршрути</p>
          </div>
          <div className="bg-white p-5">
            <p className="font-mono text-2xl font-semibold tabular-nums text-slate-900">06</p>
            <p className="mt-1 text-xs font-medium text-slate-600">Офіційних туристичних порталів</p>
          </div>
        </div>
      </section>

      {/* Featured Destinations Preview */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-blue-800 uppercase">
                Вибрані напрямки
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-slate-900">
                Від українських твердинь до чудес світу
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('world')}
              className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-blue-800 hover:underline"
            >
              <span>Усі місця світу</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {featuredLandmarks.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <div>
                  <MediaFrame
                    landmark={item}
                    aspectClass="aspect-[4/3]"
                    onOpenLightbox={onOpenLightbox}
                  />
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1 text-slate-700 font-medium">
                        <MapPin className="h-3.5 w-3.5 text-blue-800" />
                        {item.location}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.scope === 'ukraine' ? 'Україна' : 'Світ'}</span>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl font-semibold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(item.scope === 'ukraine' ? 'ukraine' : 'world', item.id)
                    }
                    className="text-xs font-semibold text-slate-900 hover:text-blue-800"
                  >
                    Читати докладніше
                  </button>
                  <a
                    href={item.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-blue-800 hover:underline"
                  >
                    <span>Джерело</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section Directory — Quick Entrance to All 4 Additional Pages */}
      <section className="border-t border-slate-200 bg-slate-50/50 py-14">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-500 uppercase">
            <Compass className="h-4 w-4 text-blue-800" />
            <span>Структура путівника</span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                id: 'ukraine' as PageId,
                num: '01',
                title: 'Україна туристична',
                desc: 'Софія Київська, Кам’янець-Подільський, Карпати, Львів, Синевир, Хортиця та Одеса.',
              },
              {
                id: 'world' as PageId,
                num: '02',
                title: 'Цікаві місця світу',
                desc: 'Мачу-Пікчу в Перу, Петра в Йорданії, Римський Колізей в Італії та храми Кіото в Японії.',
              },
              {
                id: 'routes' as PageId,
                num: '03',
                title: 'Наші маршрути',
                desc: 'Детальні плани поїздок на 2–5 днів із зупинками, відстанями та транспортом.',
              },
              {
                id: 'tips' as PageId,
                num: '04',
                title: 'Корисні поради',
                desc: 'Чекліст зборів, правила безпеки, авторське право та перевірені гіперпосилання.',
              },
            ].map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => onNavigate(section.id)}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 text-left transition-colors hover:border-blue-800 focus-visible:outline-2 focus-visible:outline-blue-700"
              >
                <div>
                  <span className="font-mono text-xs font-medium text-slate-400">
                    {section.num}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-slate-900 group-hover:text-blue-800">
                    {section.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {section.desc}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-blue-800">
                  <span>Перейти на сторінку</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Map Section (Creative Bonus Task) */}
      <InteractiveMap onNavigate={onNavigate} onOpenLightbox={onOpenLightbox} />
    </div>
  );
}
