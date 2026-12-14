import { ArrowUpRight } from 'lucide-react';
import type { PageId } from '../data/travelData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-2xl font-bold text-slate-900">Подорожуємо</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              Навчально-просвітницький туристичний атлас про культурну та природну спадщину України й світу.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              Авторське право: усі фотоілюстрації створено спеціально для проєкту «Подорожуємо», а географічні факти й посилання наведено з відкритих офіційних джерел (ЮНЕСКО, Ukraine.ua, Укрзалізниця) із зазначенням правовласників.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-slate-900 uppercase">
              Сторінки сайту
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              {[
                { id: 'home' as PageId, label: 'Головна' },
                { id: 'ukraine' as PageId, label: 'Україна туристична' },
                { id: 'world' as PageId, label: 'Цікаві місця світу' },
                { id: 'routes' as PageId, label: 'Наші маршрути' },
                { id: 'tips' as PageId, label: 'Корисні поради' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="hover:text-blue-800 hover:underline transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-slate-900 uppercase">
              Офіційні туристичні ресурси
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <a
                  href="https://ukraine.ua"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-blue-800 hover:underline"
                >
                  <span>Офіційний портал Ukraine.ua</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://whc.unesco.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-blue-800 hover:underline"
                >
                  <span>Світова спадщина ЮНЕСКО</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://booking.uz.gov.ua"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-blue-800 hover:underline"
                >
                  <span>Квитки АТ «Укрзалізниця»</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.openstreetmap.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-blue-800 hover:underline"
                >
                  <span>OpenStreetMap</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Сайт «Подорожуємо». Практична робота № 3.</span>
          <span>5 сторінок · Інтерактивна карта України та світу · Усі посилання перевірено</span>
        </div>
      </div>
    </footer>
  );
}
