import {useMemo, useState} from 'react';
import {Disc3, FolderOpen, Search, X} from 'lucide-react';
import {CATALOG_AREAS, PRICE_COP} from '../data/catalogData';

interface CatalogExplorerProps {
  onOpenPaymentModal: () => void;
}

export function CatalogExplorer({onOpenPaymentModal}: CatalogExplorerProps) {
  const [activeAreaId, setActiveAreaId] = useState<string>(CATALOG_AREAS[0].id);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeArea = useMemo(
    () => CATALOG_AREAS.find((area) => area.id === activeAreaId) ?? CATALOG_AREAS[0],
    [activeAreaId]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!normalizedQuery) return [];
    return CATALOG_AREAS.flatMap((area) =>
      area.items
        .filter(
          (item) =>
            item.title.toLowerCase().includes(normalizedQuery) ||
            item.detail.toLowerCase().includes(normalizedQuery) ||
            item.format.toLowerCase().includes(normalizedQuery) ||
            area.name.toLowerCase().includes(normalizedQuery)
        )
        .map((item) => ({
          ...item,
          areaName: area.name,
        }))
    );
  }, [normalizedQuery]);

  const displayedItems = normalizedQuery ? searchResults : activeArea.items;

  return (
    <section id="catalogo" className="border-b border-white/8 bg-[#090C0A] py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Áreas del catálogo musical"
            className="flex items-center gap-2 overflow-x-auto pb-1"
          >
            {CATALOG_AREAS.map((area) => {
              const isSelected = !normalizedQuery && area.id === activeArea.id;
              return (
                <button
                  key={area.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSearchQuery('');
                    setActiveAreaId(area.id);
                  }}
                  className={`min-h-10 rounded-lg border px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'border-[#1DB954] bg-[#1DB954] font-bold text-[#041208]'
                      : 'border-white/10 bg-[#121714] text-[#B3B9B5] hover:border-white/25 hover:text-white'
                  }`}
                >
                  {area.index}. {area.shortName}
                </button>
              );
            })}
          </div>

          <div className="w-full shrink-0 lg:w-72">
            <label htmlFor="catalog-search" className="sr-only">
              Buscar género, formato o colección
            </label>
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#8E9691]"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar WAV, Rock, 2025, Karaoke..."
                className="min-h-10 w-full rounded-lg border border-white/12 bg-[#121714] pr-10 pl-10 text-sm text-white placeholder-[#7A827D] transition-colors duration-150 focus:border-[#1DB954] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-2.5 inline-flex h-7 w-7 items-center justify-center rounded text-[#8E9691] transition-colors hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#121714] lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#181E1A]">
              {!failedImages[activeArea.id] ? (
                <img
                  src={activeArea.image}
                  alt={activeArea.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({...prev, [activeArea.id]: true}))
                  }
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#121714] to-[#0B1E12] p-6 text-center">
                  <Disc3 className="h-12 w-12 text-[#1DB954]" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-bold text-white">
                    {activeArea.name}
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121714] via-[#121714]/35 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-xs font-medium text-[#1ED760]">
                  {normalizedQuery
                    ? `Búsqueda global en el catálogo`
                    : `${activeArea.index}. ${activeArea.name}`}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold leading-tight text-white">
                  {normalizedQuery
                    ? `Resultados para "${searchQuery.trim()}"`
                    : activeArea.headline}
                </h3>
              </div>
            </div>

            <div className="p-6">
              <p className="text-sm leading-relaxed text-[#B3B9B5]">
                {normalizedQuery
                  ? 'Mostrando colecciones coincidentes dentro del MegaPack 2TB.'
                  : activeArea.summary}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/8 pt-5">
                <div>
                  <p className="text-xs text-[#8E9691]">Formatos incluidos</p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-white">
                    {activeArea.totalHighlight}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenPaymentModal}
                  className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[#1DB954] px-4 py-2 text-sm font-bold text-[#041208] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1ED760] cursor-pointer"
                >
                  Desbloquear todo ({PRICE_COP})
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#121714] lg:col-span-7">
            <div className="flex items-center gap-2.5 border-b border-white/8 px-6 py-4 text-sm font-semibold text-white">
              <FolderOpen className="h-4 w-4 text-[#1DB954]" aria-hidden="true" />
              <span>
                {normalizedQuery ? 'Carpetas encontradas' : `Colecciones en ${activeArea.name}`}
              </span>
            </div>

            {displayedItems.length === 0 ? (
              <div className="px-6 py-14 text-center">
                <p className="font-display text-lg font-semibold text-white">
                  No encontramos coincidencias exactas para "{searchQuery}"
                </p>
                <p className="mt-2 text-sm text-[#8E9691]">
                  El pack contiene muchas carpetas adicionales no listadas aquí. Prueba otro término
                  o limpia el filtro.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-5 inline-flex min-h-10 items-center justify-center rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-[#1DB954] hover:text-[#1ED760] cursor-pointer"
                >
                  Ver todas las categorías
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-white/8">
                {displayedItems.map((item, idx) => (
                  <li
                    key={`${item.title}-${idx}`}
                    className="px-6 py-4 transition-colors duration-150 hover:bg-[#181E1A]"
                  >
                    <p className="font-medium text-white">{item.title}</p>
                    <p className="mt-0.5 text-xs text-[#8E9691]">
                      {item.detail}
                      {'areaName' in item && item.areaName ? ` · ${item.areaName}` : ''}
                    </p>
                  </li>
                ))}
              </ul>
            )}

            <div className="border-t border-white/8 bg-[#101412] px-6 py-4 text-xs leading-relaxed text-[#8E9691]">
              Los títulos mostrados son solo ejemplos representativos: cada carpeta del Google Drive
              contiene subcategorías, álbumes completos y colecciones adicionales listas para usar.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
