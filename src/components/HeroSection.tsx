import {useState} from 'react';
import {ArrowRight, Disc3, MessageCircle, ShieldCheck} from 'lucide-react';
import {PRICE_COP, REGULAR_PRICE_COP, WHATSAPP_BUY_URL} from '../data/catalogData';

interface HeroSectionProps {
  onOpenPaymentModal: () => void;
}

const HERO_METRICS = [
  {
    value: '+2 TB',
    label: 'Capacidad en la nube',
    note: 'Sin ocupar espacio de tu Gmail',
  },
  {
    value: '700.000+',
    label: 'Archivos organizados',
    note: 'MP3, FLAC, WAV, MP4 y MKV',
  },
  {
    value: '7 Áreas',
    label: 'Biblioteca estructurada',
    note: 'Géneros, DJ, Karaoke y Conciertos',
  },
  {
    value: PRICE_COP,
    label: 'Pago único hoy',
    note: `Antes ${REGULAR_PRICE_COP} · Entrega inmediata`,
  },
];

export function HeroSection({onOpenPaymentModal}: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="relative border-b border-white/8 bg-[#090C0A] pt-12 pb-16 lg:pt-16 lg:pb-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-medium tracking-wide text-[#1ED760]">
                Colección discográfica definitiva · 7 áreas musicales · Entrega por Google Drive
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-extrabold leading-[1.06] tracking-tight text-white">
                Más de 2 TB con 700.000 canciones, videoclips, karaokes y packs DJ
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B3B9B5] sm:text-lg">
                Escucha, mezcla, canta y proyecta en pantalla sin pagar mensualidades ni llenar tu
                disco duro. Todo ordenado por carpetas con audios en MP3, FLAC y WAV más videos en
                MP4 y MKV listos para reproducir o descargar 24/7.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#8E9691]">
                <span>Nequi, Bancolombia y Bre-B</span>
                <span aria-hidden="true">·</span>
                <span>100% libre de virus</span>
                <span aria-hidden="true">·</span>
                <span>Actualizaciones cada mes</span>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={onOpenPaymentModal}
                  className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg bg-[#1DB954] px-6 py-3 text-base font-bold text-[#041208] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#1ED760] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
                >
                  <span>Obtener acceso por {PRICE_COP}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={WHATSAPP_BUY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#121714] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#1DB954]/60 hover:bg-[#181E1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1DB954]"
                >
                  <MessageCircle className="h-4 w-4 text-[#1ED760]" aria-hidden="true" />
                  <span>Comprar por WhatsApp</span>
                </a>
              </div>

              <button
                type="button"
                onClick={onOpenPaymentModal}
                className="inline-flex items-center gap-2 text-left text-sm text-[#B3B9B5] underline decoration-white/25 underline-offset-4 transition-colors duration-150 hover:text-[#1ED760] hover:decoration-[#1ED760] cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#1DB954]" aria-hidden="true" />
                <span>¿Tienes dudas? Puedes ver el contenido antes de pagar</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-xl border border-white/10 bg-[#121714]">
              {!imageFailed ? (
                <img
                  src="/src/assets/images/hero_dj_studio_1796159753335.jpg"
                  alt="Estudio musical profesional con monitores de audio y cabina DJ iluminada en verde"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover object-center lg:min-h-[440px]"
                />
              ) : (
                <div className="flex h-full min-h-[360px] flex-col items-center justify-center bg-gradient-to-br from-[#121714] via-[#0E1E14] to-[#090C0A] p-8 text-center">
                  <Disc3 className="h-14 w-14 text-[#1DB954]" aria-hidden="true" />
                  <p className="mt-4 font-display text-xl font-bold text-white">
                    Archivo Discográfico +2 TB
                  </p>
                  <p className="mt-1 text-sm text-[#B3B9B5]">
                    MP3 · FLAC · WAV · MP4 · MKV
                  </p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090C0A]/90 via-[#090C0A]/25 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-white/15 pt-4">
                  <div>
                    <p className="text-xs font-medium tracking-wide text-[#1ED760]">
                      Acceso completo en Google Drive
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-white">
                      Descarga ilimitada o reproducción directa sin descargar
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="block text-xs text-[#B3B9B5] line-through tabular-nums">
                      {REGULAR_PRICE_COP}
                    </span>
                    <span className="font-mono text-2xl font-bold text-[#1ED760] tabular-nums">
                      {PRICE_COP}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 lg:grid-cols-4 lg:gap-6">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-lg border border-white/8 bg-[#121714] p-5"
            >
              <p className="font-mono text-2xl font-bold tracking-tight text-white tabular-nums sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#1ED760]">{metric.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#8E9691]">{metric.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
