import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clock, 
  HelpCircle, 
  ChevronDown, 
  Sparkles, 
  BadgeAlert, 
  BadgeCheck 
} from 'lucide-react';
import { FAQS } from '../types';

export default function HoursFAQ() {
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq1');
  const [isOpenNow, setIsOpenNow] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string>('Memeriksa status bengkel...');

  useEffect(() => {
    // Dynamic logic to check if workshop is currently open relative to Western Indonesian Time (WIB, UTC+7)
    const checkWorkshopStatus = () => {
      // Get current date/time on customer device
      const now = new Date();
      
      // Convert current device time to WIB (UTC+7)
      const wibOffset = 7 * 60; // WIB is UTC+7 (420 minutes)
      const localOffset = now.getTimezoneOffset(); // in minutes
      const wibTime = new Date(now.getTime() + (wibOffset + localOffset) * 60000);
      
      const day = wibTime.getDay(); // 0 is Sunday, 1 is Monday, ..., 6 is Saturday
      const hour = wibTime.getHours();
      const minutes = wibTime.getMinutes();
      const currentDecimalTime = hour + minutes / 60;

      if (day === 0) { // Sunday
        // Sunday: 07.00 - 16.00
        if (currentDecimalTime >= 7.0 && currentDecimalTime < 16.0) {
          setIsOpenNow(true);
          setStatusMessage('Buka Sekarang - Silakan berkunjung! Tutup pukul 16.00 WIB');
        } else if (currentDecimalTime < 7.0) {
          setIsOpenNow(false);
          setStatusMessage('Tutup - Buka pukul 07.00 WIB pagi ini');
        } else {
          setIsOpenNow(false);
          setStatusMessage('Tutup - Buka kembali besok pagi pukul 08.00 WIB');
        }
      } else {
        // Mon-Sat: 08.00 - 16.00
        if (currentDecimalTime >= 8.0 && currentDecimalTime < 16.0) {
          setIsOpenNow(true);
          setStatusMessage('Buka Sekarang - Silakan berkunjung! Tutup pukul 16.00 WIB');
        } else if (currentDecimalTime < 8.0) {
          setIsOpenNow(false);
          setStatusMessage('Tutup - Buka pukul 08.00 WIB pagi ini');
        } else {
          const nextOpenHour = day === 6 ? '07.00' : '08.00';
          setIsOpenNow(false);
          setStatusMessage(`Tutup - Buka kembali besok pagi pukul ${nextOpenHour} WIB`);
        }
      }
    };

    checkWorkshopStatus();
    // Re-check every 30 seconds
    const interval = setInterval(checkWorkshopStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const toggleFaq = (id: string) => {
    if (openFaqId === id) {
      setOpenFaqId(null);
    } else {
      setOpenFaqId(id);
    }
  };

  const daysSchedule = [
    { name: 'Senin', hours: '07.00 - 16.00', active: true },
    { name: 'Selasa', hours: '07.00 - 16.00', active: true },
    { name: 'Rabu', hours: '07.00 - 16.00', active: true },
    { name: 'Kamis', hours: '07.00 - 16.00', active: true },
    { name: 'Jumat', hours: '07.00 - 16.00', active: true },
    { name: 'Sabtu', hours: '07.00 - 16.00', active: true },
    { name: 'Minggu', hours: '07.00 - 16.00', active: true },
  ];

  return (
    <section id="faq" className="py-12 bg-gray-100 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dynamic Bento Box Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* LEFT COLUMN: OPERATIONAL HOURS & STATUS BADGE */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Header / Info Bento Card */}
            <div className="bg-white border border-gray-150 p-6 sm:p-8 rounded-[2rem] shadow-sm space-y-4">
              <span className="text-honda-red uppercase font-display font-extrabold tracking-widest text-[10px] bg-red-50 px-3 py-1 rounded-full block w-fit">
                JAM OPERASIONAL
              </span>
              <h2 className="font-display font-black text-gray-900 text-2xl sm:text-3xl tracking-tight leading-none">
                Jadwal Buka <br />AHASS Inti Motor 1
              </h2>
              <p className="text-gray-500 font-sans text-xs sm:text-sm leading-relaxed">
                Kami berkomitmen melayani Anda tepat tempat tepat waktu sesuai jadwal operasional resmi dealer kami di Magelang.
              </p>
            </div>
 
            {/* LIVE STATUS CARD */}
            <div className={`p-6 rounded-[2rem] border transition-all duration-300 shadow-sm ${
              isOpenNow 
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900' 
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}>
              <div className="flex items-start space-x-3.5">
                <div className={`p-2.5 rounded-xl shrink-0 ${
                  isOpenNow ? 'bg-emerald-500/10 text-emerald-600' : 'bg-amber-500/10 text-amber-600'
                }`}>
                  {isOpenNow ? <BadgeCheck className="w-5 h-5" /> : <BadgeAlert className="w-5 h-5 animate-bounce" />}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      isOpenNow ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-white'
                    }`}>
                      {isOpenNow ? 'BUKA' : 'TUTUP'}
                    </span>
                    <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider font-sans">
                      WIB (GMT+7)
                    </span>
                  </div>
                  <p className="font-sans font-black text-xs sm:text-sm mt-2 leading-relaxed">
                    {statusMessage}
                  </p>
                </div>
              </div>
            </div>
 
            {/* SCHEDULE LIST TABLE */}
            <div className="bg-white border border-gray-150 p-6 sm:p-8 rounded-[2rem] shadow-sm flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2.5 pb-4 border-b border-gray-150">
                  <Clock className="w-4 h-4 text-honda-red" />
                  <h4 className="font-display font-black text-xs text-gray-900 uppercase tracking-widest">
                    Jam Kerja Resmi AHASS
                  </h4>
                </div>
  
                <div className="mt-4 divide-y divide-gray-100">
                  {daysSchedule.map((sched) => (
                    <div 
                      key={sched.name} 
                      className={`flex justify-between items-center py-2.5 text-xs sm:text-sm ${
                        sched.name === new Date().toLocaleDateString('id-ID', { weekday: 'long' })
                          ? 'font-black text-honda-red'
                          : 'text-gray-700'
                      }`}
                    >
                      <span className="font-display font-bold">{sched.name}</span>
                      <span className={`font-mono text-xs ${sched.active ? 'font-bold' : 'text-gray-400 font-black'}`}>
                        {sched.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
 
              <span className="text-[9px] text-gray-400 font-sans block mt-6 text-center leading-relaxed font-bold tracking-wide uppercase">
                *Tutup pada Libur Resmi Keagamaan Nasional
              </span>
            </div>
 
          </div>
 
          {/* RIGHT COLUMN: INTERACTIVE FAQ ACCORDIONS */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Header Bento Card */}
            <div className="bg-white border border-gray-150 p-6 sm:p-8 rounded-[2rem] shadow-sm space-y-4">
              <span className="text-honda-red uppercase font-display font-extrabold tracking-widest text-[10px] bg-red-50 px-3 py-1 rounded-full block w-fit">
                TANYA JAWAB PELANGGAN
              </span>
              <h2 className="font-display font-black text-gray-900 text-2xl sm:text-3xl tracking-tight leading-none">
                Pertanyaan Sering Diajukan
              </h2>
              <p className="text-gray-500 font-sans text-xs sm:text-sm leading-relaxed">
                Temukan jawaban cepat atas pertanyaan mendasar mengenai suku cadang asli, metode booking, layanan garansi, dan kredibilitas sistem AHASS kami.
              </p>
            </div>
 
            {/* ACCORDION MATRIX */}
            <div className="space-y-3">
              {FAQS.map((faq) => {
                const isSelected = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                      isSelected 
                        ? 'border-honda-red bg-white shadow-md' 
                        : 'border-gray-150 hover:border-gray-350 bg-white'
                    }`}
                  >
                    
                    {/* FAQ Accordion trigger HEADER */}
                    <button
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full text-left p-5 flex justify-between items-center gap-4 focus:outline-none cursor-pointer"
                    >
                      <div className="flex items-start space-x-3">
                        <HelpCircle className={`w-4 h-4 shrink-0 mt-1 transition-colors ${
                          isSelected ? 'text-honda-red' : 'text-gray-400'
                        }`} />
                        <span className={`font-display font-bold text-xs sm:text-sm leading-tight ${
                          isSelected ? 'text-gray-950 font-black' : 'text-gray-800'
                        }`}>
                          {faq.question}
                        </span>
                      </div>
                      
                      {/* Animated Chevron indicator */}
                      <ChevronDown className={`w-4 h-4 text-gray-400 shrink-0 transition-transform duration-300 ${
                        isSelected ? 'rotate-180 text-honda-red' : ''
                      }`} />
                    </button>
 
                    {/* FAQ CONTENT (Animate with React logic) */}
                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="px-5 pb-5 pt-1 border-t border-gray-100 font-sans text-xs text-gray-500 leading-relaxed pl-12">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
 
                  </div>
                );
              })}
            </div>
 
          </div>
 
        </div>
 
      </div>
    </section>
  );
}
