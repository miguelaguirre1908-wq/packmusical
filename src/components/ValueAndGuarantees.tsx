import {useEffect, useState} from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  CloudDownload,
  HardDrive,
  MessageCircle,
  PlayCircle,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import {
  ANCHOR_VALUE_COP,
  PRICE_COP,
  REGULAR_PRICE_COP,
  VALUE_STACK,
  WHATSAPP_BUY_URL,
  WHATSAPP_TRUST_URL,
} from '../data/catalogData';

interface ValueAndGuaranteesProps {
  onOpenPaymentModal: () => void;
}

export function ValueAndGuarantees({onOpenPaymentModal}: ValueAndGuaranteesProps) {
  const [secondsLeft, setSecondsLeft] = useState<number>(14 * 60 + 42);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : 14 * 60 + 42));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  return (
    <section id="beneficios" className="border-b border-white/8 bg-[#090C0A] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#1ED760]">
            Infraestructura en la nube y control de calidad
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Diseñado para ahorrarte espacio, tiempo y dinero desde el primer minuto
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-6">
          <article className="rounded-xl border border-white/10 bg-[#121714] p-7 md:col-span-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-[#1ED760]">01</span>
              <HardDrive className="h-5 w-5 text-[#1DB954]" aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-white">
              Entrega inmediata por Google Drive sin llenar tu Gmail
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#B3B9B5]">
              Recibes acceso directo en tu correo electrónico a nuestras carpetas compartidas. Los
              más de 2 TB no consumen ni 1 MB de tu almacenamiento gratuito de Gmail ni Google
              Fotos, y puedes descargar a máxima velocidad las 24 horas del día.
            </p>
          </article>

          <article className="rounded-xl border border-white/10 bg-[#121714] p-7 md:col-span-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-[#1ED760]">02</span>
              <PlayCircle className="h-5 w-5 text-[#1DB954]" aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-white">
              Reproduce audio, videoclips y karaokes sin descargar
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#B3B9B5]">
              ¿No quieres esperar descargas pesadas? Abre cualquier canción, concierto MKV o
              videokaraoke directamente en streaming desde la aplicación móvil o la versión web de
              Google Drive en tu PC, Smart TV o teléfono.
            </p>
          </article>

          <article className="rounded-xl border border-white/10 bg-[#121714] p-7 md:col-span-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-[#1ED760]">03</span>
              <CloudDownload className="h-5 w-5 text-[#1DB954]" aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold text-white">
              Archivos de calidad original
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#B3B9B5]">
              Material obtenido directamente de fuentes originales, academias, pools DJ y
              autores, con formatos lossless (FLAC, WAV), MP3 de alta tasa y video HD.
            </p>
          </article>

          <article className="rounded-xl border border-white/10 bg-[#121714] p-7 md:col-span-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-[#1ED760]">04</span>
              <ShieldCheck className="h-5 w-5 text-[#1DB954]" aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold text-white">
              Archivos limpios y sin virus
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#B3B9B5]">
              Totalmente libres de software malicioso, ejecutables sospechosos, marcas de agua
              invasivas o enlaces con publicidad molesta.
            </p>
          </article>

          <article className="rounded-xl border border-white/10 bg-[#121714] p-7 md:col-span-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-[#1ED760]">05</span>
              <RefreshCw className="h-5 w-5 text-[#1DB954]" aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold text-white">
              Actualizaciones constantes
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#B3B9B5]">
              Agregamos nuevo contenido cada mes y actualizamos packs y enlaces diariamente para
              que tu librería musical nunca quede obsoleta.
            </p>
          </article>
        </div>

        <div
          id="oferta"
          className="mt-16 rounded-2xl border border-[#1DB954]/35 bg-[#111914] p-7 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-[#1ED760]">
                <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Tarifa promocional activa</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono font-bold tabular-nums">
                  {minutes}:{seconds} restantes en esta sesión
                </span>
              </div>

              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Todo el archivo de 2 TB por menos de lo que cuesta un almuerzo
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#B3B9B5] sm:text-base">
                Si compraras discos duros físicos o pagaras suscripciones de DJ pools y plataformas de
                karaoke por separado, gastarías más de {ANCHOR_VALUE_COP}. Hoy aseguras el acceso
                vitalicio con un único pago.
              </p>

              <ul className="mt-7 divide-y divide-white/8 border-t border-b border-white/8">
                {VALUE_STACK.map((row) => (
                  <li
                    key={row.label}
                    className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-start gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1DB954]" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-white">{row.label}</p>
                        <p className="text-xs text-[#8E9691]">{row.detail}</p>
                      </div>
                    </div>
                    <span className="pl-7 font-mono text-xs text-[#8E9691] line-through tabular-nums sm:pl-0 sm:text-right">
                      {row.individualValue}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-white/12 bg-[#0B0F0C] p-7 lg:col-span-5">
              <p className="text-xs font-medium text-[#8E9691]">
                Valor real acumulado: <span className="line-through tabular-nums">{ANCHOR_VALUE_COP}</span> · Regular:{' '}
                <span className="line-through tabular-nums">{REGULAR_PRICE_COP}</span>
              </p>

              <div className="mt-3 flex items-baseline gap-3">
                <span className="font-mono text-4xl font-extrabold tracking-tight text-[#1ED760] tabular-nums sm:text-5xl">
                  {PRICE_COP}
                </span>
                <span className="text-sm font-medium text-[#B3B9B5]">Pago único</span>
              </div>

              <p className="mt-2 text-xs text-[#8E9691]">
                Transferencia segura por Nequi, Bancolombia o Bre-B · Entrega inmediata a tu Gmail
              </p>

              <div className="mt-6 space-y-3">
                <button
                  type="button"
                  onClick={onOpenPaymentModal}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#1DB954] px-5 py-3 text-base font-bold text-[#041208] transition-colors duration-150 hover:bg-[#1ED760] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
                >
                  <span>Ver datos de pago y comprar ya</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={WHATSAPP_BUY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#121714] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#1DB954]/60 hover:bg-[#181E1A]"
                >
                  <MessageCircle className="h-4 w-4 text-[#1ED760]" aria-hidden="true" />
                  <span>Comprar directo por WhatsApp (314 824 6523)</span>
                </a>
              </div>

              <div className="mt-5 border-t border-white/8 pt-4 text-center">
                <a
                  href={WHATSAPP_TRUST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#B3B9B5] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#1ED760] hover:decoration-[#1ED760]"
                >
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#1DB954]" aria-hidden="true" />
                  <span>¿Desconfías? Solicitar el producto primero antes de pagar</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
