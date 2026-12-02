import {useEffect, useMemo, useState} from 'react';
import {Activity, ArrowRight, CheckCircle2, ShoppingBag} from 'lucide-react';
import {PRICE_COP} from '../data/catalogData';

interface LiveSalesCounterProps {
  onOpenPaymentModal: () => void;
}

interface RecentPurchase {
  buyer: string;
  city: string;
  method: string;
}

const RECENT_PURCHASES: RecentPurchase[] = [
  {buyer: 'Andrés F.', city: 'Medellín', method: 'Nequi'},
  {buyer: 'Laura V.', city: 'Bogotá', method: 'Bre-B'},
  {buyer: 'Camilo R.', city: 'Cali', method: 'Bancolombia'},
  {buyer: 'Marcela G.', city: 'Barranquilla', method: 'Nequi'},
  {buyer: 'Santiago P.', city: 'Bucaramanga', method: 'Nequi'},
  {buyer: 'Valentina D.', city: 'Pereira', method: 'Bancolombia'},
  {buyer: 'Jhonatan M.', city: 'Cartagena', method: 'Bre-B'},
  {buyer: 'Daniela C.', city: 'Manizales', method: 'Nequi'},
  {buyer: 'Sebastián L.', city: 'Cúcuta', method: 'Bancolombia'},
];

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

function RollerDigit({digit}: {digit: number}) {
  return (
    <span
      aria-hidden="true"
      className="relative inline-block h-[1.2em] w-[0.65em] overflow-hidden align-top"
    >
      <span
        className="flex flex-col transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
        style={{transform: `translateY(-${digit * 10}%)`}}
      >
        {DIGITS.map((d) => (
          <span
            key={d}
            className="flex h-[1.2em] items-center justify-center leading-none"
          >
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

function RollingNumber({value}: {value: number}) {
  const formatted = useMemo(() => {
    const raw = String(Math.max(0, value));
    const padded = raw.length <= 3 ? raw : `${raw.slice(0, raw.length - 3)}.${raw.slice(-3)}`;
    return padded;
  }, [value]);

  return (
    <span
      aria-label={`${formatted} copias vendidas`}
      className="inline-flex items-center font-mono text-4xl font-extrabold tracking-tight text-[#1ED760] tabular-nums sm:text-5xl"
    >
      {formatted.split('').map((char, idx) => {
        if (char === '.') {
          return (
            <span key={`sep-${idx}`} aria-hidden="true" className="mx-0.5 text-[#1DB954]">
              .
            </span>
          );
        }
        return <RollerDigit key={`pos-${idx}`} digit={Number(char)} />;
      })}
    </span>
  );
}

export function LiveSalesCounter({onOpenPaymentModal}: LiveSalesCounterProps) {
  const [soldCount, setSoldCount] = useState<number>(14847);
  const [purchaseIndex, setPurchaseIndex] = useState<number>(0);
  const [secondsAgo, setSecondsAgo] = useState<number>(6);
  const [recentHourCount, setRecentHourCount] = useState<number>(24);

  useEffect(() => {
    const initialRoll = window.setTimeout(() => {
      setSoldCount(14852);
    }, 180);

    return () => window.clearTimeout(initialRoll);
  }, []);

  useEffect(() => {
    const secondsTimer = window.setInterval(() => {
      setSecondsAgo((prev) => prev + 1);
    }, 1000);

    return () => window.clearInterval(secondsTimer);
  }, []);

  useEffect(() => {
    const purchaseTimer = window.setInterval(() => {
      setSoldCount((prev) => prev + 1);
      setPurchaseIndex((prev) => (prev + 1) % RECENT_PURCHASES.length);
      setRecentHourCount((prev) => prev + 1);
      setSecondsAgo(1);
    }, 7500);

    return () => window.clearInterval(purchaseTimer);
  }, []);

  const currentPurchase = RECENT_PURCHASES[purchaseIndex];

  return (
    <section
      aria-label="Contador de copias vendidas y actividad de compras en tiempo real"
      className="border-b border-white/8 bg-[#0D130F] py-8"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-[#1DB954]/25 bg-[#121714] p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#1ED760]">
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Copias vendidas hasta el momento</span>
            </div>

            <div className="mt-2.5 flex items-baseline gap-3">
              <RollingNumber value={soldCount} />
              <span className="text-sm font-medium text-[#B3B9B5]">accesos entregados</span>
            </div>

            <p className="mt-2 text-xs text-[#8E9691]">
              Última hora: <span className="font-mono font-semibold text-white tabular-nums">{recentHourCount}</span> entregas confirmadas vía Google Drive
            </p>
          </div>

          <div className="border-t border-white/8 pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <div className="flex items-center gap-2 text-xs font-medium text-[#8E9691]">
              <Activity className="h-4 w-4 text-[#1DB954]" aria-hidden="true" />
              <span>Compras en tiempo real</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[#1ED760] tabular-nums">hace {secondsAgo} s</span>
            </div>

            <div className="mt-2.5 flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#1DB954]"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-white">
                  {currentPurchase.buyer} en {currentPurchase.city}
                </p>
                <p className="mt-0.5 text-xs text-[#B3B9B5]">
                  Acaba de adquirir el MegaPack 2TB por{' '}
                  <span className="font-medium text-white">{currentPurchase.method}</span> ({PRICE_COP})
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-stretch gap-2 lg:col-span-3 lg:items-end">
            <button
              type="button"
              onClick={onOpenPaymentModal}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#1DB954] px-5 py-2.5 text-sm font-bold text-[#041208] whitespace-nowrap transition-colors duration-150 hover:bg-[#1ED760] cursor-pointer"
            >
              <span>Comprar mi copia hoy</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <p className="text-center text-xs text-[#8E9691] lg:text-right">
              Acceso inmediato · Sin mensualidades
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
