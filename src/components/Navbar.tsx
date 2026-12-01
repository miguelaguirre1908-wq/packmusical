interface NavbarProps {
  onOpenPaymentModal: () => void;
}

export function Navbar({onOpenPaymentModal}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-white/8 bg-[#090C0A]/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-8 px-6">
        <a
          href="#"
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1DB954]"
        >
          MegaPack 2TB
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B3B9B5]"
        >
          <a
            href="#catalogo"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1DB954]"
          >
            Catálogo
          </a>
          <a
            href="#navidad"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1DB954]"
          >
            Navidad
          </a>
          <a
            href="#beneficios"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1DB954]"
          >
            Beneficios
          </a>
          <a
            href="#testimonios"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1DB954]"
          >
            Testimonios
          </a>
          <a
            href="#preguntas"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1DB954]"
          >
            Preguntas
          </a>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenPaymentModal}
            className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[#1DB954] px-4 py-2 text-sm font-bold text-[#041208] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1ED760] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
          >
            Comprar $9.000 COP
          </button>
        </div>
      </div>
    </header>
  );
}
