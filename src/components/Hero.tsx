import { motion } from 'motion/react';
import { Calendar, Shield, MessageCircle, ArrowRight, Award, BadgeCheck, Clock } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  // Deep-link to WhatsApp with a prefilled message for a professional touch
  const whatsappUrl = `https://wa.me/6285290427290?text=Halo%2520AHASS%2520Inti%2520Motor%25201%2520Magelang,%2520saya%2520ingin%2520tanya%2520mengenai%2520booking%2520servis%2520motor%2520Honda%2520saya.`;

  return (
    <section id="herosection" className="bg-gray-100 pt-24 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Bento Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main Hero Card (Large Bento Block) - Col Span 8 */}
          <div className="lg:col-span-8 relative bg-[#1A1A1A] rounded-[2rem] overflow-hidden shadow-xl group min-h-[460px] sm:min-h-[520px] flex items-center">
            {/* Background Graphic Overlay */}
            <div className="absolute inset-0 z-0">
              <img
                src="/src/assets/images/regenerated_image_1783749743955.jpg"
                alt="Bengkel Honda AHASS Inti Motor 1"
                className="w-full h-full object-cover object-center opacity-30 transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/40" />
            </div>

            {/* Content Core Block */}
            <div className="relative z-10 p-8 sm:p-12 w-full max-w-2xl flex flex-col justify-center h-full">
              {/* AHASS Sub-badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-honda-red to-orange-600 text-white text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-6 rounded-full w-fit py-1.5 px-4 shadow-sm"
              >
                <Award className="w-3.5 h-3.5" />
                <span>Bengkel Resmi Honda AHASS</span>
              </motion.div>

              {/* Main Headline */}
              <h1 className="font-display font-black text-white text-3xl sm:text-4xl md:text-5xl lg:text-5xl tracking-tight leading-tight mb-4 text-balance text-shadow-md">
                AHASS Inti Motor Magelang <br />
                <span className="text-honda-red font-black">Legenda Hidup</span> Sejak 1972
              </h1>

              {/* Sub-headline */}
              <p className="text-gray-300 font-sans text-xs sm:text-sm md:text-base max-w-lg mb-8 leading-relaxed">
                Menjaga performa motor Anda dengan suku cadang asli dan mekanik ahli bersertifikat resmi PT Astra Honda Motor.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                {/* WhatsApp Booking Link */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2.5 bg-honda-red hover:bg-red-700 text-white font-display font-extrabold text-xs sm:text-sm tracking-wide py-4 px-6 rounded-2xl shadow-lg transition-all duration-300 group cursor-pointer border border-honda-red/30"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Booking via WhatsApp</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>

                {/* Native Booking Link */}
                <button
                  onClick={onOpenBooking}
                  className="flex items-center justify-center space-x-2 bg-white/15 hover:bg-white/20 text-white font-display font-semibold text-xs sm:text-sm tracking-wide py-4 px-6 rounded-2xl shadow-md transition-all duration-300 cursor-pointer border border-white/10"
                >
                  <span>Sistem Booking Website</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Mini Bento components - Col Span 4 */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Bento Block 1: Google rating mock widget */}
            <div className="bg-white rounded-[2rem] p-6 shadow-md flex flex-col justify-center items-center text-center flex-1 border border-gray-150 relative overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="absolute top-0 left-0 w-2 h-full bg-honda-red" />
              <div className="flex gap-1 mb-2">
                <span className="text-yellow-400 text-2xl font-bold animate-pulse">★★★★★</span>
              </div>
              <div className="text-4xl font-black text-gray-900 mb-1 font-display">
                4.7 <span className="text-sm font-normal text-gray-500">/ 5</span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-gray-800 uppercase tracking-widest font-display">
                1.679+ Ulasan Google
              </p>
              <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                Dipercayai oleh Ribuan Pengendara Setia di Magelang
              </p>
            </div>

            {/* Bento Block 2: Live status check & active time indicators */}
            <div className="bg-white rounded-[2rem] p-6 shadow-md flex flex-col justify-between border-l-4 border-honda-red flex-1 group hover:border-l-8 transition-all">
              <div className="flex justify-between items-center mb-4">
                <span className="font-display font-bold text-gray-400 uppercase text-[10px] tracking-widest">
                  Jam Operasional
                </span>
                <Clock className="w-4 h-4 text-honda-red" />
              </div>
              
              <div className="flex flex-col gap-2.5">
                <div className="flex justify-between items-center text-xs sm:text-sm">
                  <span className="font-semibold text-gray-700">Senin - Sabtu</span>
                  <span className="text-honda-red font-bold font-mono">07.00 - 16.00</span>
                </div>
                <div className="flex justify-between items-center text-xs sm:text-sm">
                  <span className="font-semibold text-gray-400 font-medium">Minggu</span>
                  <span className="text-gray-400 font-bold font-mono">Tetap Buka</span>
                </div>
              </div>

              <div className="p-3 bg-gray-50 rounded-xl flex items-center gap-2.5 mt-4">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
                <span className="text-[10px] font-extrabold text-gray-600 uppercase tracking-widest">
                  Sekarang Sedang Buka
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
