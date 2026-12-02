import {useState} from 'react';
import {CatalogExplorer} from './components/CatalogExplorer';
import {ColombiaNavidadSection} from './components/ColombiaNavidadSection';
import {FinalCtaFooter} from './components/FinalCtaFooter';
import {HeroSection} from './components/HeroSection';
import {LiveSalesCounter} from './components/LiveSalesCounter';
import {Navbar} from './components/Navbar';
import {PaymentModal} from './components/PaymentModal';
import {SocialProofAndFaq} from './components/SocialProofAndFaq';
import {ValueAndGuarantees} from './components/ValueAndGuarantees';

export default function App() {
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  const openPaymentModal = () => setIsPaymentModalOpen(true);
  const closePaymentModal = () => setIsPaymentModalOpen(false);

  return (
    <div className="min-h-screen bg-[#090C0A] text-[#F4F7F5]">
      <Navbar onOpenPaymentModal={openPaymentModal} />

      <main>
        <HeroSection onOpenPaymentModal={openPaymentModal} />
        <LiveSalesCounter onOpenPaymentModal={openPaymentModal} />
        <CatalogExplorer onOpenPaymentModal={openPaymentModal} />
        <ColombiaNavidadSection onOpenPaymentModal={openPaymentModal} />
        <ValueAndGuarantees onOpenPaymentModal={openPaymentModal} />
        <SocialProofAndFaq onOpenPaymentModal={openPaymentModal} />
        <FinalCtaFooter onOpenPaymentModal={openPaymentModal} />
      </main>

      <PaymentModal isOpen={isPaymentModalOpen} onClose={closePaymentModal} />
    </div>
  );
}
