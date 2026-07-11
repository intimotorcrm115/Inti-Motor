import { Gift, Sparkles, MessageCircle, Info } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import Services from './components/Services';
import Estimator from './components/Estimator';
import LocationContact from './components/LocationContact';
import HoursFAQ from './components/HoursFAQ';
import Footer from './components/Footer';

export default function App() {
  /**
   * Smoothly scroll down to the estimator block and focus on the name input
   */
  const handleOpenBooking = () => {
    const section = document.getElementById('estimator');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      // Wait slightly for scroll to complete before focusing
      setTimeout(() => {
        const input = document.getElementById('booking-name-input');
        if (input) {
          input.focus();
          // Add a subtle border glow effect temporarily
          input.classList.add('ring-2', 'ring-honda-red');
          setTimeout(() => {
            input.classList.remove('ring-2', 'ring-honda-red');
          }, 2000);
        }
      }, 800);
    }
  };

  return (
    <div className="min-h-screen bg-honda-dark text-slate-800 antialiased font-sans flex flex-col selection:bg-honda-red selection:text-white">
      
      {/* 1. Top Promotions Announcement Bar */}
      <div 
        id="top-promo-bar"
        className="bg-honda-red text-white py-2 px-4 shadow-md text-center text-xs font-semibold select-none z-50 fixed top-0 left-0 right-0 h-10 flex items-center justify-center space-x-2"
      >
        <span className="flex items-center space-x-1">
          <Gift className="w-3.5 h-3.5 fill-current animate-bounce text-yellow-300" />
          <span>PROMO BULAN INI:</span>
        </span>
        <span className="font-normal text-shadow-sm text-red-100">
          Diskon Jasa Servis Rutin 10% khusus booking online setiap hari Selasa & Rabu!
        </span>
        <button
          onClick={handleOpenBooking}
          className="bg-white text-honda-red hover:bg-gray-100 font-extrabold px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider transition-colors ml-2 cursor-pointer"
        >
          Klaim Promo
        </button>
      </div>

      <div className="pt-10 flex-1 flex flex-col">
        {/* 2. Brand Navigation */}
        <Navbar onOpenBooking={handleOpenBooking} />

        {/* 3. Hero Visual Section */}
        <main className="flex-1 flex flex-col">
          <Hero onOpenBooking={handleOpenBooking} />

          {/* 4. Social Proof Section */}
          <SocialProof />

          {/* 5. Services Grid Section */}
          <Services />

          {/* 6. Interactive Price Estimator & Booking Module */}
          <Estimator />

          {/* 7. Working Hours & FAQ Accordions */}
          <HoursFAQ />

          {/* 8. Precise Location Embed & Direct Contact */}
          <LocationContact />
        </main>

        {/* 9. Brand footer */}
        <Footer />
      </div>

    </div>
  );
}

