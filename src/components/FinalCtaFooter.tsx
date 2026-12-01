import {ArrowRight, MessageCircle, ShieldCheck} from 'lucide-react';
import {
  PRICE_COP,
  WHATSAPP_BUY_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_TRUST_URL,
} from '../data/catalogData';

interface FinalCtaFooterProps {
  onOpenPaymentModal: () => void;
}

export function FinalCtaFooter({onOpenPaymentModal}: FinalCtaFooterProps) {
  return (
    <>
      <section className="border-b border-white/8 bg-[#090C0A] py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="rounded-2xl border border-white/10 bg-[#121714] p-8 sm:p-12">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#1ED760]">
                  Acceso inmediato · Sin mensualidades · 7 áreas completas
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Llévate más de 2 TB y 700.000 archivos musicales hoy por {PRICE_COP}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#B3B9B5]">
                  Paga de forma segura por Nequi, Bre-B o Bancolombia, o conversa directamente por
                  WhatsApp para revisar el contenido antes de realizar tu transferencia.
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-3 sm:min-w-[300px]">
                <button
                  type="button"
                  onClick={onOpenPaymentModal}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#1DB954] px-6 py-3 text-base font-bold text-[#041208] whitespace-nowrap transition-colors duration-150 hover:bg-[#1ED760] cursor-pointer"
                >
                  <span>Comprar MegaPack ({PRICE_COP})</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={WHATSAPP_BUY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#181E1A] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:border-[#1DB954] hover:text-[#1ED760]"
                >
                  <MessageCircle className="h-4 w-4 text-[#1ED760]" aria-hidden="true" />
                  <span>WhatsApp {WHATSAPP_DISPLAY}</span>
                </a>

                <a
                  href={WHATSAPP_TRUST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 pt-1 text-xs font-medium text-[#B3B9B5] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#1ED760]"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#1DB954]" aria-hidden="true" />
                  <span>¿Desconfías? Solicitar el producto primero antes de pagar</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#090C0A] py-10 text-sm text-[#8E9691]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-base font-bold text-white">MegaPack 2TB</p>
            <p className="mt-1 text-xs text-[#8E9691]">
              Colección discográfica en Google Drive · Atención WhatsApp {WHATSAPP_DISPLAY}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
            <a href="#catalogo" className="transition-colors hover:text-white">
              Catálogo
            </a>
            <a href="#beneficios" className="transition-colors hover:text-white">
              Beneficios
            </a>
            <a href="#testimonios" className="transition-colors hover:text-white">
              Testimonios
            </a>
            <a href="#preguntas" className="transition-colors hover:text-white">
              Preguntas
            </a>
            <button
              type="button"
              onClick={onOpenPaymentModal}
              className="font-semibold text-[#1ED760] transition-colors hover:text-white cursor-pointer"
            >
              Datos de pago
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
