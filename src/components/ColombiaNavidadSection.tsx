import {useState} from 'react';
import {ArrowRight, Calendar, Disc3, MessageCircle, Sparkles} from 'lucide-react';
import {PRICE_COP, WHATSAPP_BUY_URL} from '../data/catalogData';

interface ColombiaNavidadSectionProps {
  onOpenPaymentModal: () => void;
}

const COLOMBIA_HOLIDAY_HIGHLIGHTS = [
  {
    title: 'Novenas, Día de Velitas y reuniones en familia',
    description:
      'Desde música infantil para los más pequeños hasta boleros, baladas románticas y videokaraokes para cantar juntos en la sala o en la finca sin que anuncios de YouTube corten la noche.',
  },
  {
    title: '24 y 31 de diciembre con parranda sin interrupciones',
    description:
      'Cumbia colombiana, música tropical, salsa clásica, merengue, remixes de fiesta y carpetas de hora loca listas para sonar seguido aunque estés en un paseo o finca con señal débil.',
  },
  {
    title: 'Temporada alta para DJs, bares y eventos en Colombia',
    description:
      'Afronta fiestas empresariales, grados y remates de fin de año con librerías 2025 en WAV y MP3 con BPM, sets DVJ en pantalla y backups profesionales sin pagar mensualidades en dólares.',
  },
];

export function ColombiaNavidadSection({onOpenPaymentModal}: ColombiaNavidadSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="navidad"
      className="border-b border-white/8 bg-[#0C120E] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex items-center gap-2 text-sm font-medium text-[#1ED760]">
                <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Edición especial diciembre en Colombia</span>
              </div>

              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Que este diciembre en tu casa, finca o negocio no falte música ni se corte con comerciales
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#B3B9B5]">
                En Colombia la Navidad arranca desde el Día de Velitas, sigue en las Novenas y
                explota el 24 y el 31. Por menos de lo que cuesta un domicilio navideño ({PRICE_COP}
                ), aseguras música, videoclips y karaokes descargables para llevar en USB o reproducir
                directo desde tu celular o Smart TV.
              </p>

              <ul className="mt-7 divide-y divide-white/8 border-t border-b border-white/8">
                {COLOMBIA_HOLIDAY_HIGHLIGHTS.map((item) => (
                  <li key={item.title} className="py-4">
                    <p className="font-display text-base font-bold text-white">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#B3B9B5]">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onOpenPaymentModal}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#1DB954] px-6 py-3 text-sm font-bold text-[#041208] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1ED760] cursor-pointer sm:text-base"
              >
                <span>Asegurar pack navideño ({PRICE_COP})</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={WHATSAPP_BUY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#121714] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#1DB954]/60 hover:bg-[#181E1A]"
              >
                <MessageCircle className="h-4 w-4 text-[#1ED760]" aria-hidden="true" />
                <span>Pagar con Nequi / Bre-B por WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-xl border border-white/10 bg-[#121714]">
              {!imageFailed ? (
                <img
                  src="/src/assets/images/colombia_navidad_fiesta_1796164112176.jpg"
                  alt="Celebración navideña colombiana en terraza nocturna con luces cálidas y cabina DJ"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover object-center lg:min-h-[480px]"
                />
              ) : (
                <div className="flex h-full min-h-[380px] flex-col items-center justify-center bg-gradient-to-br from-[#121714] via-[#0F2116] to-[#090C0A] p-8 text-center">
                  <Sparkles className="h-12 w-12 text-[#1DB954]" aria-hidden="true" />
                  <p className="mt-4 font-display text-xl font-bold text-white">
                    Navidad y Año Nuevo en Colombia
                  </p>
                  <p className="mt-1 text-sm text-[#B3B9B5]">
                    Parranda · Cumbia · Karaokes · Set DJ 2025
                  </p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090C0A]/90 via-[#090C0A]/30 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="flex items-start justify-between gap-4 border-t border-white/15 pt-4">
                  <div>
                    <p className="text-xs font-medium text-[#1ED760]">
                      Pago fácil en todo el país · Nequi, Bre-B y Bancolombia
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-white">
                      Listo en minutos para tus fiestas de diciembre y paseos de fin de año
                    </p>
                  </div>
                  <Disc3 className="h-6 w-6 shrink-0 text-[#1DB954]" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
