import { motion } from 'motion/react';
import { Settings, Droplets, ShieldCheck, Hammer, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Services() {
  const serviceList = [
    {
      id: 'routine',
      icon: <Settings className="w-5 h-5 text-white" />,
      title: 'Servis Rutin (Tune-Up)',
      subtitle: 'Standar Pabrikan Honda',
      desc: 'Pembersihan Throttle Body/Karburator, pembersihan injeksi, reset ECU (Electronic Control Unit), penyetelan rantai/rem, cek tegangan aki, kelistrikan, ban, serta pemeriksaan detail pada 15 poin vital motor Anda agar selalu nyaman dan hemat bensin.',
      features: ['Pembersihan Throttle Body', 'Kalibrasi Sensor TP & Reset ECU', 'Pemeriksaan 15 Poin Vital', 'Garansi Servis 1 Minggu'],
      color: 'bg-honda-red',
    },
    {
      id: 'oil',
      icon: <Droplets className="w-5 h-5 text-white" />,
      title: 'Ganti Oli (AHM Oil)',
      subtitle: 'Pelumas Orisinal AHM',
      desc: 'Penggantian oli mesin dan oli transmisi (gardan) dengan pelumas resmi AHM Oil (tipe MPX 1, MPX 2, SPX 1, atau SPX 2) yang diformulasikan khusus oleh Honda R&D untuk mempertahankan performa optimal dan melumasi bagian tersempit dalam mesin.',
      features: ['AHM Oil SPX (Sintetis Penuh)', 'AHM Oil MPX (Sasis Standar)', 'Penggantian Oli Transmisi', 'Analisis Kekentalan Oli Bekas'],
      color: 'bg-amber-500',
    },
    {
      id: 'parts',
      icon: <ShieldCheck className="w-5 h-5 text-white" />,
      title: 'Suku Cadang Asli (HGP)',
      subtitle: 'Honda Genuine Parts',
      desc: 'Jaminan ketersediaan suku cadang asli berstiker segel hologram Astra Honda Motor (HGP). Dari busi, kampas rem, filter udara, bohlam, aki, hingga satu set Drive Belt & Roller matic. Keawetan, presisi, dan aspek keamanan berkendara Anda terjamin.',
      features: ['100% Segel Hologram AHM', 'Desain Presisi Pabrikan', 'Daya Tahan Lebih Tinggi', 'Bebas Khawatir Rusak di Jalan'],
      color: 'bg-emerald-500',
    },
    {
      id: 'heavy',
      icon: <Hammer className="w-5 h-5 text-white" />,
      title: 'Perbaikan Berat',
      subtitle: 'Penanganan Overhaul Ahli',
      desc: 'Layanan turun mesin (overhaul), perbaikan silinder blok/piston, ganti stang seher, sirkulasi kabel kelistrikan rumit pada sistem injeksi PGM-FI, penggantian satu set suspensi, hingga penyetelan sasis setelah insiden dengan peralatan modern.',
      features: ['Overhaul Piston / Turun Mesin', 'Diagnosis Kelistrikan PGM-FI', 'Penanganan Masalah Magnet & Aki', 'Ditangani Mekanik Senior Grade A'],
      color: 'bg-blue-600',
    },
  ];

  return (
    <section id="services" className="bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Bento Grid Header Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8 items-stretch">
          
          {/* Main Services Info Promo Box */}
          <div className="lg:col-span-12 bg-white rounded-[2rem] p-8 sm:p-10 shadow-md border border-gray-150 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="space-y-2 max-w-2xl text-left">
              <span className="text-honda-red uppercase font-display font-extrabold tracking-widest text-[10px] bg-red-50 px-3 py-1 rounded-full">
                LAYANAN RESMI AHASS
              </span>
              <h2 className="font-display font-black text-gray-900 text-2xl sm:text-3xl tracking-tight">
                Solusi Perawatan Lengkap Motor Honda Anda
              </h2>
              <p className="text-gray-500 font-sans text-xs sm:text-sm">
                Kami menyediakan spektrum lengkap servis berkala dan darurat, didukung teknologi komputerisasi diagnostik modern yang terhubung langsung dengan sistem injeksi motor Honda Anda.
              </p>
            </div>
            
            <a
              href="#estimator"
              className="inline-flex items-center space-x-2 bg-honda-red hover:bg-red-700 text-white font-display font-extrabold text-xs tracking-wider uppercase px-6 py-4 rounded-2xl shadow-sm transition-all duration-300 shrink-0 select-none"
            >
              <span>Estimasi Biaya</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Service items wrapped inside gorgeous bento boxes */}
          {serviceList.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="lg:col-span-6 bg-white rounded-[2rem] p-6 sm:p-8 shadow-sm border border-gray-150 hover:shadow-lg hover:border-gray-300 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-5">
                
                {/* Icon & Subtitle header */}
                <div className="flex items-center space-x-4">
                  <div className={`${service.color} p-3 rounded-2xl shadow-sm group-hover:scale-105 transition-transform duration-300 shrink-0`}>
                    {service.icon}
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-gray-400 font-display">
                      {service.subtitle}
                    </span>
                    <h3 className="font-display font-black text-gray-900 text-lg sm:text-xl mt-0.5">
                      {service.title}
                    </h3>
                  </div>
                </div>

                {/* Service deep text */}
                <p className="text-gray-500 font-sans text-xs leading-relaxed">
                  {service.desc}
                </p>

                {/* Sub features checklists */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 border-t border-gray-100">
                  {service.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center space-x-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span className="text-xs font-sans text-gray-700 font-medium whitespace-nowrap overflow-hidden text-ellipsis">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>

              </div>

              {/* Bottom Card CTA */}
              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-[9px] uppercase font-extrabold tracking-widest text-honda-red font-display">
                  Suku Cadang Asli HGP
                </span>
                
                <a
                  href="#estimator"
                  className="flex items-center space-x-1.5 text-xs font-bold text-gray-800 hover:text-honda-red transition-all"
                >
                  <span>Cek Biaya</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

            </motion.div>
          ))}

          {/* Quick Help Bento Bar */}
          <div className="lg:col-span-12 bg-[#1A1A1A] rounded-[2rem] p-8 shadow-md text-white relative overflow-hidden group">
            <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-10 pointer-events-none bg-gradient-to-l from-white to-transparent" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1.5 text-left">
                <span className="text-honda-red tracking-widest font-display font-extrabold text-[10px] uppercase bg-red-500/15 py-1 px-3 rounded-full">
                  INFORMASI BERKALA
                </span>
                <h3 className="font-display font-black text-xl sm:text-2xl">
                  Kupon Servis Gratis (KSG) Baru Saja Habis?
                </h3>
                <p className="text-gray-400 font-sans text-xs sm:text-sm max-w-2xl leading-relaxed">
                  Tetap lakukan servis berkala setiap 2.000 km atau 2 bulan sekali untuk mengklaim garansi rangka sasis 5 tahun honda & garansi mesin 3 tahun. Suku cadang asli menjamin keawetan jangka panjang yang optimal.
                </p>
              </div>
              
              <a
                href="https://wa.me/6288803000123"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-honda-red hover:bg-red-700 text-white font-display font-extrabold text-xs tracking-wider uppercase py-4 px-6 rounded-2xl transition-all duration-300 shadow-md shrink-0 cursor-pointer text-center w-full md:w-auto"
              >
                Konsultasi WhatsApp Gratis
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
