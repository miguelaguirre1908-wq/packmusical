import {useEffect, useState} from 'react';
import {Check, Copy, MessageCircle, ShieldCheck, X} from 'lucide-react';
import {
  PAYMENT_ACCOUNTS,
  PRICE_COP,
  WHATSAPP_BUY_URL,
  WHATSAPP_PAID_URL,
  WHATSAPP_TRUST_URL,
} from '../data/catalogData';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PaymentModal({isOpen, onClose}: PaymentModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2200);
    } catch {
      setCopiedId(id);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
      />

      <div className="relative z-10 max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/12 bg-[#121714] p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="text-xs font-medium text-[#1ED760]">
              Entrega inmediata por Google Drive
            </p>
            <h2 id="payment-modal-title" className="mt-1 font-display text-2xl font-bold text-white">
              Datos de transferencia · {PRICE_COP}
            </h2>
            <p className="mt-1 text-sm text-[#B3B9B5]">
              Pago único sin mensualidades. Copia el número, transfiere y envía tu Gmail por
              WhatsApp.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana de pago"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#181E1A] text-[#B3B9B5] transition-colors hover:border-white/25 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-3">
          {PAYMENT_ACCOUNTS.map((account) => {
            const isCopied = copiedId === account.id;
            return (
              <div
                key={account.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-[#0B0F0C] p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#8E9691]">
                    <span className="font-semibold text-white">{account.method}</span>
                    <span aria-hidden="true">·</span>
                    <span>{account.accountType}</span>
                  </div>
                  <p className="mt-1 font-mono text-xl font-bold tracking-wide text-[#1ED760] tabular-nums">
                    {account.accountNumber}
                  </p>
                  <p className="mt-0.5 text-xs text-[#8E9691]">{account.note}</p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(account.id, account.accountNumber)}
                  className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isCopied
                      ? 'border-[#1DB954] bg-[#1DB954]/15 text-[#1ED760]'
                      : 'border-white/15 bg-[#121714] text-white hover:border-[#1DB954] hover:text-[#1ED760]'
                  }`}
                >
                  {isCopied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copiar número</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-6 rounded-xl border border-white/10 bg-[#0B0F0C] p-4 text-xs leading-relaxed text-[#B3B9B5]">
          <p className="font-semibold text-white">Pasos para recibir tu acceso al instante:</p>
          <p className="mt-1.5">
            1. Transfiere <span className="font-mono font-semibold text-white">{PRICE_COP}</span> a
            Nequi (<span className="font-mono">3148246523</span>), Bre-B (
            <span className="font-mono">1000636440</span>) o Bancolombia (
            <span className="font-mono">31100138240</span>).
          </p>
          <p className="mt-1">
            2. Pulsa el botón de WhatsApp abajo y envíanos el comprobante junto con tu correo{' '}
            <span className="font-semibold text-white">Gmail</span>.
          </p>
          <p className="mt-1">
            3. Habilitamos el acceso inmediato en tu Google Drive para ver en línea o descargar 24/7.
          </p>
        </div>

        <div className="mt-6 space-y-3">
          <a
            href={WHATSAPP_PAID_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#1DB954] px-5 py-3 text-sm font-bold text-[#041208] transition-colors duration-150 hover:bg-[#1ED760]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Ya transferí — Enviar comprobante y Gmail por WhatsApp</span>
          </a>

          <a
            href={WHATSAPP_BUY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#181E1A] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#1DB954]/60 hover:text-[#1ED760]"
          >
            <MessageCircle className="h-4 w-4 text-[#1ED760]" aria-hidden="true" />
            <span>Quiero comprar ya el pack musical por WhatsApp</span>
          </a>
        </div>

        <div className="mt-5 border-t border-white/10 pt-4 text-center">
          <a
            href={WHATSAPP_TRUST_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 text-sm font-medium text-[#1ED760] underline decoration-[#1DB954]/50 underline-offset-4 transition-colors hover:text-white"
          >
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>¿Desconfías? Solicitar el producto primero antes de pagar</span>
          </a>
        </div>
      </div>
    </div>
  );
}
