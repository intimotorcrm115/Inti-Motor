import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Compass, 
  Copy, 
  Check, 
  MessageCircle,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

export default function LocationContact() {
  const [copied, setCopied] = useState(false);

  const address = 'Jl. Ahmad Yani No.31, Magelang, Kec. Magelang Tengah, Kota Magelang, Jawa Tengah 56117';
  const phone = '62-8529-0427-290';

  const copyToClipboard = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-12 bg-gray-100 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Title Banner in Bento Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          <div className="lg:col-span-12 bg-white rounded-[2rem] p-8 sm:p-10 shadow-sm border border-gray-150 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="space-y-2 text-left max-w-3xl">
              <span className="text-honda-red uppercase font-display font-extrabold tracking-widest text-[10px] bg-red-50 px-3 py-1 rounded-full">
                KUNJUNGI BENGKEL AHASS KAMI
              </span>
              <h2 className="font-display font-black text-gray-900 text-2xl sm:text-3xl tracking-tight">
                Lokasi Strategis & Kontak Resmi
              </h2>
              <p className="text-gray-500 font-sans text-xs sm:text-sm">
                Silakan datang langsung ke bengkel kami untuk berkonsultasi atau lakukan servis secara mandiri. Kami siap menyambut Anda dengan standar pelayanan kebersihan pabrikan Astra Honda yang super aman dan nyaman.
              </p>
            </div>
          </div>
        </div>

        {/* Dynamic Bento Block Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* LEFT: INFORMATION DETAILS */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            <div className="bg-white border border-gray-150 p-6 sm:p-8 rounded-[2rem] shadow-sm space-y-6 flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-[10px] uppercase font-extrabold text-honda-red tracking-wider bg-red-50/50 w-fit px-3 py-1 rounded-full block">
                  Informasi Kontak Bengkel
                </span>
                
                <h3 className="font-display font-black text-gray-900 text-lg sm:text-xl tracking-tight">
                  AHASS Inti Motor 1 Magelang
                </h3>
                
                {/* Info grid cards */}
                <div className="space-y-4 pt-2">
                  
                  {/* Map Pin Address */}
                  <div className="bg-gray-50 border border-gray-200 p-4 rounded-xl flex items-start space-x-4">
                    <div className="bg-honda-red/10 p-2.5 rounded-lg text-honda-red shrink-0 mt-0.5">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <h4 className="font-display font-bold text-xs text-gray-900 leading-none">
                        Alamat Lengkap
                      </h4>
                      <p className="text-gray-600 font-sans text-[11px] leading-normal">
                        {address}
                      </p>
                      <div className="flex items-center space-x-3 pt-1">
                        <button
                          onClick={copyToClipboard}
                          className="flex items-center space-x-1.5 text-[10px] font-semibold text-gray-500 hover:text-honda-red transition-colors cursor-pointer"
                        >
                          {copied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-500" />
                              <span className="text-emerald-600 font-bold">Berhasil Disalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-gray-400" />
                              <span className="font-bold">Salin Alamat</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Telephone */}
                  <div className="bg-gray-50 border border-gray-200 p-4 rounded-xl flex items-start space-x-4">
                    <div className="bg-honda-red/10 p-2.5 rounded-lg text-honda-red shrink-0 mt-0.5">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-display font-bold text-xs text-gray-900 leading-none">
                        Telepon / WhatsApp resmi
                      </h4>
                      <p className="text-gray-900 font-sans text-sm font-extrabold mt-1.5 leading-none">
                        {phone}
                      </p>
                      <span className="text-[9px] text-gray-400 block mt-1.5 font-bold tracking-wider uppercase">
                        Konsultasi, Keluhan, & Darurat Ringan
                      </span>
                      <div className="flex items-center space-x-2 pt-3">
                        <a
                          href={`tel:${phone.replace(/-/g, '')}`}
                          className="bg-gray-900 hover:bg-black text-white font-extrabold font-display text-[9px] uppercase tracking-wider px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                        >
                          Panggil Telepon
                        </a>
                        <a
                          href="https://wa.me/6288803000123"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold font-display text-[9px] uppercase tracking-wider px-3 py-1.5 rounded-lg flex items-center space-x-1 transition-colors cursor-pointer"
                        >
                          <MessageCircle className="w-3 h-3 fill-current" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Driving directions button */}
              <div className="pt-4 border-t border-gray-150">
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=AHASS+Inti+Motor+1+Magelang"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-2 bg-honda-red hover:bg-red-700 text-white font-display font-extrabold text-xs tracking-widest uppercase py-4 px-6 rounded-xl shadow-md transition-all cursor-pointer group"
                >
                  <Compass className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
                  <span>Petunjuk Arah (Maps)</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* RIGHT: MAP EMBED */}
          <div className="lg:col-span-7 flex flex-col">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full h-full min-h-[360px] sm:min-h-[440px] bg-white border border-gray-150 rounded-[2rem] overflow-hidden shadow-sm flex flex-col justify-between"
            >
              
              {/* Map Header details */}
              <div className="bg-white px-6 py-4 border-b border-gray-150 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
                  <span className="text-[10px] text-gray-500 font-sans font-bold uppercase tracking-wider">
                    Google Maps Resmi Terintegrasi
                  </span>
                </div>
                <a
                  href="https://maps.google.com/?q=AHASS+Inti+Motor+1+Magelang"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-honda-red hover:text-red-700 font-display font-black flex items-center space-x-1"
                >
                  <span>Buka Tab Baru</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Map Iframe */}
              <div className="flex-1 w-full bg-gray-50">
                <iframe
                  id="google-maps-iframe"
                  title="Peta Lokasi AHASS Inti Motor 1 Magelang"
                  src="https://maps.google.com/maps?q=Jl.+Ahmad+Yani+No.31%2C+Magelang%2C+Kec.+Magelang+Tengah%2C+Kota+Magelang%2C+Jawa+Tengah+56117&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0 min-h-[300px]"
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Map footer directions helper */}
              <div className="bg-gray-50 px-6 py-4.5 border-t border-gray-150 text-center">
                <p className="text-[10px] sm:text-xs text-gray-500 font-sans leading-relaxed">
                  *Terletak strategis di pusat Kota Magelang (Jl. Ahmad Yani), sangat mudah diakses dari Alun-Alun Magelang maupun arah luar kota.
                </p>
              </div>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
