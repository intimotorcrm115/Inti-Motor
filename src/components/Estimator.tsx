import { useState, useMemo, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator, 
  MessageCircle, 
  Check, 
  Bike, 
  Calendar, 
  Clock, 
  User, 
  Settings,
  HelpCircle,
  FileText,
  BadgeCheck,
  ChevronRight
} from 'lucide-react';
import { 
  MOTORCYCLE_CATEGORIES, 
  MOTORCYCLE_MODELS, 
  SERVICE_ITEMS,
  MotorcycleModel,
  ServiceItem 
} from '../types';

export default function Estimator() {
  // States
  const [selectedModelId, setSelectedModelId] = useState<string>(MOTORCYCLE_MODELS[0].id);
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>(['routine_tuneup', 'oil_mpx2']);
  
  // Booking Form States
  const [bookingName, setBookingName] = useState<string>('');
  const [bookingPhone, setBookingPhone] = useState<string>('');
  const [bookingPlate, setBookingPlate] = useState<string>('');
  const [bookingDate, setBookingDate] = useState<string>('');
  const [bookingTime, setBookingTime] = useState<string>('09:00');
  const [bookingNotes, setBookingNotes] = useState<string>('');

  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);

  // Find selected motorcycle model details
  const selectedMotorcycle = useMemo(() => {
    return MOTORCYCLE_MODELS.find(m => m.id === selectedModelId) || MOTORCYCLE_MODELS[0];
  }, [selectedModelId]);

  // Find selected category name
  const selectedCategory = useMemo(() => {
    return MOTORCYCLE_CATEGORIES.find(c => c.id === selectedMotorcycle.category) || MOTORCYCLE_CATEGORIES[0];
  }, [selectedMotorcycle]);

  // Helper to calculate price of a single service item for selected motorcycle
  const getItemPrice = (item: ServiceItem) => {
    if (item.pricingType === 'by_category') {
      const modifier = item.categoryModifiers?.[selectedMotorcycle.category];
      return modifier !== undefined ? modifier : item.basePrice;
    }
    return item.basePrice;
  };

  // Filter out services that are not applicable to selected motorcycle (modifier of 0)
  const applicableServices = useMemo(() => {
    return SERVICE_ITEMS.filter(item => {
      if (item.pricingType === 'by_category') {
        const modifier = item.categoryModifiers?.[selectedMotorcycle.category];
        return modifier !== 0; // 0 means not applicable
      }
      return true;
    });
  }, [selectedMotorcycle]);

  // Handle checking/unchecking a service
  const toggleService = (id: string) => {
    if (selectedServiceIds.includes(id)) {
      // Keep at least one service selected
      if (selectedServiceIds.length > 1) {
        setSelectedServiceIds(selectedServiceIds.filter(item => item !== id));
      }
    } else {
      setSelectedServiceIds([...selectedServiceIds, id]);
    }
  };

  // Total Cost computation
  const totalCost = useMemo(() => {
    return selectedServiceIds.reduce((total, id) => {
      const item = SERVICE_ITEMS.find(s => s.id === id);
      if (item) {
        return total + getItemPrice(item);
      }
      return total;
    }, 0);
  }, [selectedServiceIds, selectedMotorcycle]);

  // Format money to Indonesian Rupiah (IDR)
  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(num);
  };

  // Compile and trigger WhatsApp redirection
  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!bookingName || !bookingPhone || !bookingDate || !bookingPlate) {
      alert('Mohon isi semua field wajib (Nama, Nomor WA, Plat Nomor, dan Tanggal Servis).');
      return;
    }

    // List selected services names and prices
    const servicesText = selectedServiceIds
      .map((id, index) => {
        const item = SERVICE_ITEMS.find(s => s.id === id);
        if (item) {
          return `${index + 1}. ${item.name} (${formatIDR(getItemPrice(item))})`;
        }
        return '';
      })
      .filter(Boolean)
      .join('%0A');

    // Day name helper for aesthetic booking
    const formattedDate = new Date(bookingDate).toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    // Message compilation template
    const textMessage = `Halo AHASS Inti Motor 1 Magelang,%0A` +
      `Saya ingin melakukan *Booking Servis Motor Honda* via Website:%0A%0A` +
      `*DATA PELANGGAN:*%0A` +
      `• Nama: ${bookingName}%0A` +
      `• No. WhatsApp: ${bookingPhone}%0A` +
      `• Nomor Plat: ${bookingPlate.toUpperCase()}%0A%0A` +
      `*KENDARAAN:*%0A` +
      `• Model Motor: ${selectedMotorcycle.name}%0A` +
      `• Kategori: ${selectedCategory.name}%0A` +
      `• Oli Standar: ${selectedMotorcycle.recommendedOil}%0A%0A` +
      `*JADWAL SERVIS:*%0A` +
      `• Hari/Tanggal: ${formattedDate}%0A` +
      `• Jam Kedatangan: Pukul ${bookingTime} WIB%0A%0A` +
      `*LAYANAN PILIHAN:*%0A` +
      `${servicesText}%0A%0A` +
      `*ESTIMASI BIAYA:* *${formatIDR(totalCost)}*%0A` +
      (bookingNotes ? `*KELUHAN & CATATAN:* ${bookingNotes}%0A` : '') +
      `%0AMohon konfirmasi booking saya. Terima kasih!`;

    // Open WhatsApp
    const waUrl = `https://wa.me/6285290427290?text=${textMessage}`;
    window.open(waUrl, '_blank');
    setBookingSuccess(true);
  };

  return (
    <section id="estimator" className="bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Bento Grid Header Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8 items-stretch">
          <div className="lg:col-span-12 bg-white rounded-[2rem] p-8 sm:p-10 shadow-md border border-gray-150 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="space-y-2 max-w-3xl text-left">
              <span className="text-honda-red uppercase font-display font-extrabold tracking-widest text-[10px] bg-red-50 px-3 py-1 rounded-full">
                INTERAKTIF & TRANSPARAN
              </span>
              <h2 className="font-display font-black text-gray-900 text-2xl sm:text-3xl tracking-tight">
                Hitung Estimasi Biaya & Booking Servis
              </h2>
              <p className="text-gray-500 font-sans text-xs sm:text-sm">
                Silakan pilih model motor Honda Anda dan pilih jenis perawatan yang dibutuhkan. Sistem kami akan menghitung perkiraan biaya servis resmi secara transparan. Anda juga bisa langsung menjadwalkan kedatangan Anda!
              </p>
            </div>
          </div>
        </div>

        {/* Major Grid: Left (Motor & Services Selection) | Right (Form + Bill receipt) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT: SELECTIONS (8 Cols on large) */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Step 1 Card: Motorcycle Selector */}
            <div className="bg-white border border-gray-150 p-6 sm:p-8 rounded-[2rem] shadow-sm">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-honda-red text-white w-7 h-7 rounded-lg font-display font-black text-sm flex items-center justify-center shrink-0">
                  1
                </div>
                <div>
                  <h3 className="font-display font-black text-gray-900 text-md sm:text-lg leading-none">
                    Pilih Model Motor Honda Anda
                  </h3>
                  <p className="text-gray-400 font-sans text-xs mt-1">
                    Memastikan suku cadang dan takaran oli tepat sesuai spesifikasi pabrikan
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5 font-sans">
                    Varian Motor
                  </label>
                  <select
                    id="motorcycle-model-select"
                    value={selectedModelId}
                    onChange={(e) => {
                      const newId = e.target.value;
                      setSelectedModelId(newId);
                      // Auto adjust services (e.g. remove CVT if not matic)
                      const nextMotorcycle = MOTORCYCLE_MODELS.find(m => m.id === newId);
                      if (nextMotorcycle && (nextMotorcycle.category === 'bebek' || nextMotorcycle.category === 'sport')) {
                        setSelectedServiceIds(prev => prev.filter(id => id !== 'cvt_service' && id !== 'part_vbelt_set'));
                      }
                    }}
                    className="w-full bg-gray-50 border border-gray-250 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-honda-red focus:border-honda-red font-bold text-gray-800"
                  >
                    {MOTORCYCLE_MODELS.map((model) => (
                      <option key={model.id} value={model.id}>
                        {model.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="bg-gray-50 border border-gray-200 p-3.5 rounded-xl flex items-center space-x-3">
                  <div className="bg-honda-red/10 p-2.5 rounded-lg text-honda-red">
                    <Bike className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-400 font-extrabold uppercase block tracking-wider">
                      Oli Standar Utama:
                    </span>
                    <span className="text-xs text-gray-800 font-extrabold block mt-0.5">
                      {selectedMotorcycle.recommendedOil}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2 Card: Services Checklist */}
            <div className="bg-white border border-gray-150 p-6 sm:p-8 rounded-[2rem] shadow-sm">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-honda-red text-white w-7 h-7 rounded-lg font-display font-black text-sm flex items-center justify-center shrink-0">
                  2
                </div>
                <div>
                  <h3 className="font-display font-black text-gray-900 text-md sm:text-lg leading-none">
                    Pilih Jenis Layanan Perawatan
                  </h3>
                  <p className="text-gray-400 font-sans text-xs mt-1">
                    Silakan pilih layanan yang ingin dimasukkan ke dalam estimasi kedatangan Anda
                  </p>
                </div>
              </div>

              {/* Collateral Service groupings */}
              <div className="space-y-6">
                
                {/* Tune Up Service Section */}
                <div className="space-y-3">
                  <span className="text-[10px] uppercase font-bold text-honda-red tracking-wider block bg-red-50/50 w-fit px-3 py-1 rounded-full">
                    Servis Tune-Up & Pembersihan
                  </span>
                  
                  {applicableServices.filter(s => s.category === 'tuneup').map((item) => (
                    <div
                      key={item.id}
                      onClick={() => toggleService(item.id)}
                      className={`border p-4 rounded-xl flex items-start gap-4 cursor-pointer transition-all ${
                        selectedServiceIds.includes(item.id)
                          ? 'border-honda-red bg-red-50/20 shadow-xs'
                          : 'border-gray-150 bg-white hover:border-gray-300'
                      }`}
                    >
                      <div className="pt-0.5">
                        <div className={`w-4 h-4 rounded-md border flex items-center justify-center transition-all ${
                          selectedServiceIds.includes(item.id)
                            ? 'bg-honda-red border-honda-red text-white'
                            : 'border-gray-350 bg-white'
                        }`}>
                          {selectedServiceIds.includes(item.id) && <Check className="w-3 h-3 stroke-[3px]" />}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="font-display font-bold text-gray-900 text-xs">
                            {item.name}
                          </h4>
                          <span className="font-sans font-bold text-honda-red text-xs shrink-0 bg-red-50 px-2 py-0.5 rounded-full">
                            {formatIDR(getItemPrice(item))}
                          </span>
                        </div>
                        <p className="text-gray-500 font-sans text-[11px] mt-1 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Oils Service Section */}
                <div className="space-y-3 pt-2">
                  <span className="text-[10px] uppercase font-bold text-honda-red tracking-wider block bg-red-50/50 w-fit px-3 py-1 rounded-full">
                    Pelumas Ganti Oli (AHM Oil)
                  </span>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {applicableServices.filter(s => s.category === 'oil').map((item) => (
                      <div
                        key={item.id}
                        onClick={() => {
                          // Mutually exclusive: If selecting standard oil, unselect other oils (within oil category)
                          // Except Transmission grease oil/Gear oil which is supplementary
                          const oilsInSelection = selectedServiceIds.filter(id => {
                            const found = SERVICE_ITEMS.find(s => s.id === id);
                            return found?.category === 'oil' && found.id !== 'oil_transmission';
                          });
                          
                          if (item.id === 'oil_transmission') {
                            toggleService(item.id);
                          } else {
                            if (selectedServiceIds.includes(item.id)) {
                              toggleService(item.id);
                            } else {
                              // Filter out existing engine oils from selection
                              const nextSelection = selectedServiceIds.filter(id => !oilsInSelection.includes(id));
                              setSelectedServiceIds([...nextSelection, item.id]);
                            }
                          }
                        }}
                        className={`border p-3.5 rounded-xl flex items-start gap-3 cursor-pointer transition-all ${
                          selectedServiceIds.includes(item.id)
                            ? 'border-honda-red bg-red-50/20'
                            : 'border-gray-150 bg-white hover:border-gray-300'
                        }`}
                      >
                        <div className="pt-0.5">
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${
                            selectedServiceIds.includes(item.id)
                              ? 'bg-honda-red border-honda-red text-white'
                              : 'border-gray-350 bg-white'
                          }`}>
                            {selectedServiceIds.includes(item.id) && <Check className="w-2.5 h-2.5 stroke-[3px]" />}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-display font-semibold text-gray-800 text-xs">
                            {item.name}
                          </h4>
                          <span className="font-sans font-extrabold text-honda-red text-xs block mt-1">
                            {formatIDR(item.basePrice)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Suku Cadang Service Section */}
                <div className="space-y-3 pt-2">
                  <span className="text-[10px] uppercase font-bold text-honda-red tracking-wider block bg-red-50/50 w-fit px-3 py-1 rounded-full">
                    Suku Cadang Penunjang (Honda Genuine Parts)
                  </span>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {applicableServices.filter(s => s.category === 'parts').map((item) => (
                      <div
                        key={item.id}
                        onClick={() => toggleService(item.id)}
                        className={`border p-3.5 rounded-xl flex items-start gap-3 cursor-pointer transition-all ${
                          selectedServiceIds.includes(item.id)
                            ? 'border-honda-red bg-red-50/20'
                            : 'border-gray-150 bg-white hover:border-gray-300'
                        }`}
                      >
                        <div className="pt-0.5">
                          <div className={`w-3.5 h-3.5 rounded-md border flex items-center justify-center transition-all ${
                            selectedServiceIds.includes(item.id)
                              ? 'bg-honda-red border-honda-red text-white'
                              : 'border-gray-350 bg-white'
                          }`}>
                            {selectedServiceIds.includes(item.id) && <Check className="w-2.5 h-2.5 stroke-[3px]" />}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-display font-medium text-gray-800 text-xs text-balance">
                            {item.name}
                          </h4>
                          <span className="font-sans font-semibold text-honda-red text-xs block mt-1">
                            {formatIDR(getItemPrice(item))}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Perbaikan Berat Service Section */}
                <div className="space-y-3 pt-2">
                  <span className="text-[10px] uppercase font-bold text-honda-red tracking-wider block bg-red-50/50 w-fit px-3 py-1 rounded-full">
                    Layanan Perbaikan Kompleks / Berat
                  </span>
                  
                  {applicableServices.filter(s => s.category === 'heavy').map((item) => (
                    <div
                      key={item.id}
                      onClick={() => toggleService(item.id)}
                      className={`border p-4 rounded-xl flex items-start gap-4 cursor-pointer transition-all ${
                        selectedServiceIds.includes(item.id)
                          ? 'border-honda-red bg-red-50/20'
                          : 'border-gray-150 bg-white hover:border-gray-300'
                      }`}
                    >
                      <div className="pt-0.5">
                        <div className={`w-4 h-4 rounded-md border flex items-center justify-center transition-all ${
                          selectedServiceIds.includes(item.id)
                            ? 'bg-honda-red border-honda-red text-white'
                            : 'border-gray-350 bg-white'
                        }`}>
                          {selectedServiceIds.includes(item.id) && <Check className="w-3 h-3 stroke-[3px]" />}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="font-display font-bold text-gray-900 text-xs">
                            {item.name}
                          </h4>
                          <span className="font-sans font-bold text-honda-red text-xs shrink-0">
                            {formatIDR(getItemPrice(item))}
                          </span>
                        </div>
                        <p className="text-gray-500 font-sans text-[11px] mt-1 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </div>

          </div>

          {/* RIGHT: BILL SUMMARY & BOOKING FORM (5 Cols on large) */}
          <div className="lg:col-span-5 flex flex-col space-y-6 lg:sticky lg:top-24">
            
            {/* Calculation Receipt Card */}
            <div className="bg-[#1A1A1A] text-white rounded-[2rem] p-6 sm:p-8 shadow-xl relative overflow-hidden">
              <div className="absolute right-0 top-0 w-24 h-24 bg-honda-red/15 rounded-full blur-3xl animate-pulse" />
              
              <div className="flex items-center space-x-2.5 pb-4 border-b border-white/10">
                <Calculator className="w-5 h-5 text-honda-red animate-pulse" />
                <h3 className="font-display font-black text-sm uppercase tracking-wider">
                  Rincian Estimasi Biaya
                </h3>
              </div>

              <div className="py-4 space-y-3.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400 font-bold uppercase tracking-widest text-[9px]">Motor Seleksi:</span>
                  <span className="font-extrabold text-gray-100">{selectedMotorcycle.name}</span>
                </div>
                
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400 font-bold uppercase tracking-widest text-[9px]">Tipe Kendaraan:</span>
                  <span className="text-shadow-sm bg-white/10 px-2 py-0.5 rounded text-[10px] font-bold text-blue-300">
                    {selectedCategory.name}
                  </span>
                </div>

                <div className="pt-2 h-px bg-white/5" />

                {/* Iterative lists of services in bill */}
                <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                  {selectedServiceIds.map((id) => {
                    const item = SERVICE_ITEMS.find(s => s.id === id);
                    if (!item) return null;
                    return (
                      <div key={id} className="flex justify-between items-start text-xs leading-none py-1">
                        <span className="text-gray-300 truncate max-w-[180px]">{item.name}</span>
                        <span className="font-mono text-gray-100 shrink-0">{formatIDR(getItemPrice(item))}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-3 border-t border-dashed border-white/20 flex justify-between items-center">
                  <span className="text-xs font-semibold text-gray-200">Total Perkiraan Biaya:</span>
                  <span className="font-display font-black text-honda-red text-xl sm:text-2xl">
                    {formatIDR(totalCost)}
                  </span>
                </div>
              </div>

              <div className="bg-white/5 rounded-xl p-3 flex items-start space-x-2.5 text-[9px] text-gray-400 leading-relaxed">
                <HelpCircle className="w-3.5 h-3.5 text-honda-red shrink-0" />
                <p>
                  *Harga di atas merupakan estimasi harga resmi jasa & part. Biaya akhir bisa sedikit menyesuaikan bergantung sasis di bengkel lapangan (misal, penggantian part aus tambahan setelah pemeriksaan tim teknis dan persetujuan tertulis Anda).
                </p>
              </div>
            </div>

            {/* Interactive Booking Form Card */}
            <div className="bg-white border border-gray-150 p-6 sm:p-8 rounded-[2rem] shadow-sm">
              <h3 className="font-display font-black text-gray-900 text-md sm:text-lg tracking-tight mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-honda-red" />
                Daftar Jadwal Kedatangan
              </h3>

              <form onSubmit={handleBookingSubmit} className="space-y-4">
                
                {/* Name field */}
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1 font-sans">
                    Nama Lengkap <span className="text-honda-red">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      id="booking-name-input"
                      type="text"
                      required
                      placeholder="Contoh: Hendra Wijaya"
                      value={bookingName}
                      onChange={(e) => setBookingName(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-3 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-honda-red focus:border-honda-red text-gray-800"
                    />
                  </div>
                </div>

                {/* WhatsApp Phone field */}
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1 font-sans">
                    Nomor WhatsApp <span className="text-honda-red">*</span>
                  </label>
                  <div className="relative">
                    <MessageCircle className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      id="booking-phone-input"
                      type="tel"
                      required
                      placeholder="Contoh: 081234567890"
                      value={bookingPhone}
                      onChange={(e) => setBookingPhone(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-3 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-honda-red focus:border-honda-red text-gray-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {/* Plate motor field */}
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1 font-sans">
                      Nomor Plat Motor <span className="text-honda-red">*</span>
                    </label>
                    <input
                      id="booking-plate-input"
                      type="text"
                      required
                      placeholder="AA 1234 AB"
                      value={bookingPlate}
                      onChange={(e) => setBookingPlate(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-honda-red focus:border-honda-red text-gray-800 font-bold uppercase placeholder:normal-case"
                    />
                  </div>

                  {/* Arrival notes */}
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1 font-sans">
                      Waktu Kedatangan <span className="text-honda-red">*</span>
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-2.5 top-3 w-4 h-4 text-gray-400" />
                      <select
                        id="booking-time-select"
                        value={bookingTime}
                        onChange={(e) => setBookingTime(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-8 pr-2 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-honda-red focus:border-honda-red text-gray-800 font-semibold"
                      >
                        <option value="08:00">08.00 WIB</option>
                        <option value="09:00">09.00 WIB</option>
                        <option value="10:00">10.00 WIB</option>
                        <option value="11:00">11.00 WIB</option>
                        <option value="13:00">13.00 WIB</option>
                        <option value="14:00">14.00 WIB</option>
                        <option value="15:00">15.00 WIB</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Booking Date field */}
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1 font-sans">
                    Pilih Tanggal Servis <span className="text-honda-red">*</span>
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      id="booking-date-input"
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]} // prevent past dates
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-3 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-honda-red focus:border-honda-red text-gray-800 font-semibold"
                    />
                  </div>
                  <span className="text-[10px] text-gray-400 font-sans block mt-1">
                    *Bengkel tutup hari Minggu. Senin - Sabtu buka pukul 08:00 - 16:00.
                  </span>
                </div>

                {/* Notes/Complaints field */}
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1 font-sans">
                    Keluhan & Catatan Tambahan (Opsional)
                  </label>
                  <textarea
                    id="booking-notes-input"
                    rows={2}
                    placeholder="Contoh: Kampas rem depan terasa tipis, ada bunyi mendecit..."
                    value={bookingNotes}
                    onChange={(e) => setBookingNotes(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-honda-red focus:border-honda-red text-gray-800"
                  />
                </div>

                {/* Booking submit button */}
                <button
                  id="booking-submit-btn"
                  type="submit"
                  className="w-full flex items-center justify-center space-x-2 bg-honda-red hover:bg-red-700 text-white font-display font-extrabold text-xs tracking-widest uppercase py-4 px-4 rounded-xl shadow-xs transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-current animate-bounce" />
                  <span>KIRIM BOOKING VIA WHATSAPP</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>

                {/* Success Notification Alert */}
                <AnimatePresence>
                  {bookingSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="bg-emerald-100 border border-emerald-300 text-emerald-800 p-3 rounded-lg text-xs font-sans text-center mt-2 flex items-center justify-center gap-1.5"
                    >
                      <BadgeCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Booking terkirim! Alihkan ke WhatsApp...</span>
                    </motion.div>
                  )}
                </AnimatePresence>

              </form>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
