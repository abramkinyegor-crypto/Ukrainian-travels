import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckSquare, ShieldCheck, Square } from 'lucide-react';
import {
  GENERATED_IMAGES,
  PACKING_CHECKLIST,
  RESOURCE_LINKS,
} from '../data/travelData';

const STORAGE_KEY = 'podorozhuiemo_checklist_v1';

export function TipsPage() {
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [checkedIds]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
      {/* Header */}
      <header className="border-b border-slate-200 pb-8">
        <p className="text-xs font-semibold tracking-wider text-blue-800 uppercase">
          Розділ 04 · Підготовка та ресурси
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          Корисні поради мандрівникам
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
          Практичні рекомендації щодо планування бюджету, безпеки в дорозі, відповідального ставлення до природи й перевірені державні та міжнародні ресурси.
        </p>
      </header>

      {/* Main Content + Interactive Checklist */}
      <section className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Core Advice Sections */}
        <div className="lg:col-span-7 space-y-8">
          <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
            <span className="font-mono text-xs text-slate-400">01. Підготовка</span>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-slate-900">
              Документи, квитки та офлайн-доступ
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              Перед виїздом збережіть копії документів, електронних квитків та бронювань у телефоні для доступу без інтернету. Для подорожей у гори обов’язково завантажте офлайн-карти та повідомте близьким про запланований маршрут.
            </p>
          </article>

          <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
            <span className="font-mono text-xs text-slate-400">02. Екологія та культура</span>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-slate-900">
              Принцип відповідального туризму (Leave No Trace)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              Перебуваючи у національних парках (Карпатський НПП, Синевир, Хортиця, Йосеміті), пересувайтеся лише маркованими стежками, не залишайте сміття та поважайте місцеві правила збереження культурної спадщини.
            </p>
          </article>

          <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
            <span className="font-mono text-xs text-slate-400">03. Цифрова грамотність і авторське право</span>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-slate-900">
              Перевірка достовірності та повага до авторства
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              Користуйтеся офіційними порталами заповідників, музеїв і транспортних перевізників, щоб отримувати актуальні графіки роботи та ціни. Публікуючи власні звіти чи сайти про мандрівки, використовуйте авторські фото або зображення з відкритими ліцензіями (Creative Commons) та завжди зазначайте джерела фактів.
            </p>
          </article>
        </div>

        {/* Right: Interactive Checklist & Visual */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
              <img
                src={GENERATED_IMAGES.routesFlatlay}
                alt="Підготовка карти, компаса та записника перед подорожжю"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-semibold text-slate-900">
                  Чекліст зборів
                </h2>
                <span className="font-mono text-xs font-semibold tabular-nums text-blue-800">
                  {checkedIds.length} / {PACKING_CHECKLIST.length}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Відмічайте підготовлені речі — список зберігається у вашому браузері.
              </p>

              <ul className="mt-5 space-y-2.5">
                {PACKING_CHECKLIST.map((item) => {
                  const checked = checkedIds.includes(item.id);
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-pressed={checked}
                        className={`flex w-full items-start gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${
                          checked
                            ? 'border-blue-200 bg-blue-50/60 text-slate-500 line-through'
                            : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        {checked ? (
                          <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-blue-800" />
                        ) : (
                          <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                        )}
                        <span>{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {checkedIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCheckedIds([])}
                  className="mt-4 text-xs font-semibold text-slate-500 hover:text-slate-900"
                >
                  Очистити відмітки
                </button>
              )}
            </div>
          </div>
        </aside>
      </section>

      {/* Verified External Resources Directory */}
      <section className="mt-16 border-t border-slate-200 pt-12">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-800 uppercase">
          <ShieldCheck className="h-4 w-4" />
          <span>Перевірені гіперпосилання</span>
        </div>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-slate-900">
          Корисні туристичні ресурси
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Усі посилання ведуть на офіційні державні, міжнародні або відкриті картографічні сервіси та відкриваються у новій вкладці.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {RESOURCE_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-blue-800"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-medium text-blue-800">{link.category}</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-800" />
                </div>
                <h3 className="mt-3 font-serif text-xl font-semibold text-slate-900 group-hover:text-blue-800">
                  {link.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {link.organization}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {link.description}
                </p>
              </div>
              <span className="mt-5 block truncate font-mono text-xs text-slate-400 group-hover:text-blue-700">
                {link.url}
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
