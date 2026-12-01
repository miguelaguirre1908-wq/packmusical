import {useState} from 'react';
import {ChevronDown, MessageCircle, ShieldCheck} from 'lucide-react';
import {FAQ_ITEMS, TESTIMONIALS, WHATSAPP_TRUST_URL} from '../data/catalogData';

interface SocialProofAndFaqProps {
  onOpenPaymentModal: () => void;
}

export function SocialProofAndFaq({onOpenPaymentModal}: SocialProofAndFaqProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      <section id="testimonios" className="border-b border-white/8 bg-[#090C0A] py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1ED760]">
              Prueba social verificada
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Cómo lo usan DJs, bares de karaoke y coleccionistas
            </h2>
            <p className="mt-3 text-base text-[#B3B9B5]">
              Resultados reales de compradores que dejaron de pagar suscripciones mensuales o de
              descargar archivos con virus.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.name}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#121714] p-7"
              >
                <div className="space-y-4">
                  <p className="text-sm leading-relaxed text-[#8E9691]">
                    <span className="font-semibold text-[#B3B9B5]">Antes:</span> {item.before}
                  </p>
                  <p className="text-base leading-relaxed text-white">
                    <span className="font-semibold text-[#1ED760]">Resultado:</span> {item.outcome}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/8 pt-4">
                  <p className="font-display text-sm font-bold text-white">{item.name}</p>
                  <p className="text-xs text-[#8E9691]">
                    {item.role} · {item.city}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="preguntas" className="border-b border-white/8 bg-[#090C0A] py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#1ED760]">
                Resuelve cualquier objeción
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Preguntas frecuentes antes de comprar
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#B3B9B5]">
                Si todavía tienes dudas sobre el espacio en tu Google Drive, los formatos o la
                seguridad de tu compra, aquí tienes respuestas directas.
              </p>

              <div className="mt-8 rounded-xl border border-white/10 bg-[#121714] p-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#1DB954]" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      Garantía de compra sin riesgo
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#B3B9B5]">
                      ¿Desconfías de pagar por adelantado? Escríbenos por WhatsApp y solicita ver
                      el contenido primero antes de transferir los $9.000 COP.
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={WHATSAPP_TRUST_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#181E1A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#1DB954] hover:text-[#1ED760]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#1ED760]" aria-hidden="true" />
                    <span>Ver contenido antes de pagar</span>
                  </a>
                  <button
                    type="button"
                    onClick={onOpenPaymentModal}
                    className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[#1DB954] px-4 py-2 text-xs font-bold text-[#041208] transition-colors hover:bg-[#1ED760] cursor-pointer"
                  >
                    Comprar ahora ($9.000 COP)
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-white/10 rounded-xl border border-white/10 bg-[#121714]">
                {FAQ_ITEMS.map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div key={faq.question}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#181E1A] cursor-pointer"
                      >
                        <span className="font-display text-base font-semibold text-white">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#1DB954] transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 text-sm leading-relaxed text-[#B3B9B5]">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
