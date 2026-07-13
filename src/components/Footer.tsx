import { ShieldCheck, MessageCircle, Phone, MapPin, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-honda-dark text-white pt-16 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Box 1: Brand details (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="bg-honda-red text-white py-1 px-3 rounded-md font-display font-bold text-xs">
                AHASS
              </div>
              <span className="font-display font-extrabold text-base tracking-tight">
                INTI MOTOR 1
              </span>
            </div>
            
            <p className="text-gray-400 font-sans text-xs sm:text-sm leading-relaxed max-w-sm">
              Bengkel Resmi Honda (AHASS 08123) Magelang. Kami berkomitmen untuk selalu menghadirkan pelayanan otomotif sepeda motor Honda terbaik dengan suku cadang asli dan jaminan mekanik ahli tersertifikasi Astra Honda Motor.
            </p>

            <div className="flex items-center space-x-2 text-[10px] text-gray-500">
              <ShieldCheck className="w-4 h-4 text-honda-red" />
              <span>Jaringan Bengkel Resmi PT Astra Honda Motor</span>
            </div>
          </div>

          {/* Box 2: Quick Links (3 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-honda-red">
              Navigasi Cepat
            </h4>
            <div className="flex flex-col space-y-2.5">
              <a href="#herosection" className="text-gray-400 hover:text-white transition-colors text-xs font-semibold">
                Beranda Utama
              </a>
              <a href="#services" className="text-gray-400 hover:text-white transition-colors text-xs font-semibold">
                Layanan Servis
              </a>
              <a href="#estimator" className="text-gray-400 hover:text-white transition-colors text-xs font-semibold">
                Hitung Estimasi Biaya
              </a>
              <a href="#contact" className="text-gray-400 hover:text-white transition-colors text-xs font-semibold">
                Lokasi & Kontak
              </a>
              <a href="#faq" className="text-gray-400 hover:text-white transition-colors text-xs font-semibold">
                Pertanyaan (FAQ)
              </a>
            </div>
          </div>

          {/* Box 3: Hours & Quick Contact (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-honda-red">
              Hubungi Kami
            </h4>
            
            <div className="flex flex-col space-y-3 font-sans text-xs text-gray-400">
              <div className="flex items-start space-x-2.5">
                <Phone className="w-4 h-4 text-honda-red shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-gray-300">Hotline Bengkel:</span>
                  <a href="tel:085290427290" className="hover:text-white mt-1 block">
                    0852-9042-7290
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <MessageCircle className="w-4 h-4 text-honda-red shrink-0 mt-0.5 fill-current" />
                <div>
                  <span className="block font-bold text-gray-300">Layanan WhatsApp:</span>
                  <a href="https://wa.me/6285290427290" target="_blank" rel="noopener noreferrer" className="hover:text-white mt-1 block">
                    62 852-9042-7290
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <Mail className="w-4 h-4 text-honda-red shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-gray-300">Email Resmi:</span>
                  <a href="mailto:intimotor115@gmail.com" className="hover:text-white mt-1 block break-all">
                    intimotor115@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Box 4: Magelang Area Details (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-honda-red">
              Kantor & Bengkel
            </h4>
            
            <div className="flex items-start space-x-2 font-sans text-xs text-gray-400">
              <MapPin className="w-4 h-4 text-honda-red shrink-0 mt-0.5" />
              <address className="not-italic leading-relaxed">
                <span className="block font-bold text-gray-300">Magelang Tengah:</span>
                Jl. Ahmad Yani No.31, Magelang, Kec. Magelang Tengah, Kota Magelang, Jawa Tengah 56117
              </address>
            </div>

            <div className="pt-2">
              <span className="block text-[10px] text-gray-500 uppercase font-bold font-sans">
                Jam Kerja:
              </span>
              <p className="text-gray-300 font-sans text-xs font-bold mt-1">
                Senin - Sabtu: 08.00 - 16.00 WIB
              </p>
              <p className="text-gray-500 font-sans text-[10px] mt-0.5">
                *Minggu & Tanggal Merah Besar: Libur
              </p>
            </div>
          </div>

        </div>

        {/* Copyright, disclaimer, Scroll to top */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left space-y-1">
            <p className="text-xs text-gray-500 font-sans">
              &copy; {new Date().getFullYear()} AHASS Inti Motor 1 Magelang. Seluruh hak cipta dilindungi.
            </p>
            <p className="text-[10px] text-gray-600 font-sans">
              Honda Genuine Parts, AHM Oil, dan seluruh logo komersial Astra Honda Motor adalah merek dagang berlisensi dari PT Astra Honda Motor dan Honda Motor Co., Ltd.
            </p>
          </div>

          {/* Back to top bullet button */}
          <button
            onClick={scrollToTop}
            title="Kembali Ke Atas"
            className="bg-honda-red hover:bg-red-700 text-white p-3 rounded-full shadow-lg transition-transform hover:-translate-y-1 cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
