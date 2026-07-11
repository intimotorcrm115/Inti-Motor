export interface Testimonial {
  id: string;
  name: string;
  motorcycle: string;
  rating: number;
  text: string;
  date: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface MotorcycleCategory {
  id: string;
  name: string; // e.g., Matic (< 125cc), Matic Besar (>= 150cc), Bebek, Sport
}

export interface MotorcycleModel {
  id: string;
  name: string;
  category: string; // matches id of MotorcycleCategory
  recommendedOil: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  category: 'tuneup' | 'oil' | 'parts' | 'heavy';
  description: string;
  basePrice: number; // in IDR
  pricingType: 'flat' | 'by_category';
  categoryModifiers?: Record<string, number>; // maps category id to cost adjustment
}

// Structured constant data for the application
export const MOTORCYCLE_CATEGORIES: MotorcycleCategory[] = [
  { id: 'matic_sm', name: 'Matic Kecil (BeAT, Scoopy, Genio)' },
  { id: 'matic_lg', name: 'Matic Besar (Vario, PCX, ADV, Stylo)' },
  { id: 'bebek', name: 'Bebek (Supra, Revo, Sonic)' },
  { id: 'sport', name: 'Sport (Verza, CB150R, CBR150, CRF150)' }
];

export const MOTORCYCLE_MODELS: MotorcycleModel[] = [
  { id: 'beat', name: 'Honda BeAT / BeAT Street', category: 'matic_sm', recommendedOil: 'AHM Oil MPX 2 (0.65L / 0.8L)' },
  { id: 'scoopy', name: 'Honda Scoopy', category: 'matic_sm', recommendedOil: 'AHM Oil MPX 2 (0.65L)' },
  { id: 'genio', name: 'Honda Genio', category: 'matic_sm', recommendedOil: 'AHM Oil MPX 2 (0.65L)' },
  { id: 'vario125', name: 'Honda Vario 125', category: 'matic_lg', recommendedOil: 'AHM Oil MPX 2 / SPX 2 (0.8L)' },
  { id: 'vario160', name: 'Honda Vario 160', category: 'matic_lg', recommendedOil: 'AHM Oil SPX 2 (0.8L)' },
  { id: 'pcx160', name: 'Honda PCX 150 / 160', category: 'matic_lg', recommendedOil: 'AHM Oil SPX 2 (0.8L)' },
  { id: 'adv160', name: 'Honda ADV 150 / 160', category: 'matic_lg', recommendedOil: 'AHM Oil SPX 2 (0.8L)' },
  { id: 'stylo160', name: 'Honda Stylo 160', category: 'matic_lg', recommendedOil: 'AHM Oil SPX 2 (0.8L)' },
  { id: 'revo', name: 'Honda Revo Fit / X', category: 'bebek', recommendedOil: 'AHM Oil MPX 1 (0.8L)' },
  { id: 'supra125', name: 'Honda Supra X 125', category: 'bebek', recommendedOil: 'AHM Oil MPX 1 (0.8L)' },
  { id: 'supra_gtr', name: 'Honda Supra GTR 150', category: 'bebek', recommendedOil: 'AHM Oil SPX 1 (1.1L)' },
  { id: 'verza', name: 'Honda CB150 Verza', category: 'sport', recommendedOil: 'AHM Oil MPX 1 (1.0L)' },
  { id: 'cb150r', name: 'Honda CB150R StreetFire', category: 'sport', recommendedOil: 'AHM Oil SPX 1 (1.1L)' },
  { id: 'cbr150r', name: 'Honda CBR150R', category: 'sport', recommendedOil: 'AHM Oil SPX 1 (1.1L)' },
  { id: 'crf150l', name: 'Honda CRF150L', category: 'sport', recommendedOil: 'AHM Oil MPX 1 / SPX 1 (1.0L)' }
];

export const SERVICE_ITEMS: ServiceItem[] = [
  // Tune Up / Servis Rutin
  {
    id: 'routine_tuneup',
    name: 'Servis Rutin + Pembersihan Injeksi',
    category: 'tuneup',
    description: 'Pembersihan Throttle Body/Karburator, reset ECU, setel rantai, cek kelistrikan, tekanan ban, & 15 poin pemeriksaan AHASS.',
    basePrice: 90000,
    pricingType: 'by_category',
    categoryModifiers: {
      'matic_sm': 90000,
      'matic_lg': 110000,
      'bebek': 90000,
      'sport': 130000
    }
  },
  {
    id: 'cvt_service',
    name: 'Servis CVT + Greasing (Khusus Matic)',
    category: 'tuneup',
    description: 'Bongkar blok CVT, pembersihan komponen, amplas mangkok kopling, & pemberian grease (pelumas) CVT khusus Honda.',
    basePrice: 35000,
    pricingType: 'by_category',
    categoryModifiers: {
      'matic_sm': 35000,
      'matic_lg': 45000,
      'bebek': 0, // Not applicable
      'sport': 0  // Not applicable
    }
  },
  
  // Oli
  {
    id: 'oil_mpx2',
    name: 'Ganti Oli AHM MPX 2 (Matic)',
    category: 'oil',
    description: 'Oli standar Honda untuk efisiensi bahan bakar maksimal dan perlindungan mesin kopling kering (Matic).',
    basePrice: 67000,
    pricingType: 'flat'
  },
  {
    id: 'oil_spx2',
    name: 'Ganti Oli AHM SPX 2 (Matic Premium-Sintetis)',
    category: 'oil',
    description: 'Oli full-synthetic premium untuk perlindungan mesin matic di temperatur tinggi. Performa lebih ringan.',
    basePrice: 80500,
    pricingType: 'flat'
  },
  {
    id: 'oil_mpx1',
    name: 'Ganti Oli AHM MPX 1 (Bebek / Sport)',
    category: 'oil',
    description: 'Oli standar Honda kopling basah, menjaga keawetan dan kopling presisi.',
    basePrice: 98500,
    pricingType: 'flat'
  },
  {
    id: 'oil_spx1',
    name: 'Ganti Oli AHM SPX 1 (Sport Premium-Sintetis)',
    category: 'oil',
    description: 'Oli full-synthetic premium khusus motorsport Honda untuk akselerasi luar biasa dan proteksi ekstrem.',
    basePrice: 119500,
    pricingType: 'flat'
  },
  {
    id: 'oil_transmission',
    name: 'Ganti Oli Gardan / Gear Oil (Matic)',
    category: 'oil',
    description: 'Pelumas gigi transmisi matic resmi AHM. Mencegah keausan gigi reduksi dan meredam kebisingan.',
    basePrice: 15000,
    pricingType: 'flat'
  },

  // Suku Cadang Populer
  {
    id: 'part_sparkplug',
    name: 'Busi Honda Genuine Parts (NGK/Denso)',
    category: 'parts',
    description: 'Busi standar orisinal Astra Honda Motor untuk pembakaran optimal dan kemudahan starter.',
    basePrice: 25000,
    pricingType: 'flat'
  },
  {
    id: 'part_brakepad_front',
    name: 'Kampas Rem Belakang (Brake Shoe) / Kampas Rem Depan (Pad Set)',
    category: 'parts',
    description: 'Kampas rem orisinal Honda tanpa asbes dengan koefisien gesek optimal demi keamanan pengereman tinggi.',
    basePrice: 55000,
    pricingType: 'flat'
  },
  {
    id: 'part_airfilter',
    name: 'Saringan Udara (Viscous Element Air Filter)',
    category: 'parts',
    description: 'Dilengkapi pelumas khusus penyaring debu halus, melindungi piston dari goresan partikel asing.',
    basePrice: 50000,
    pricingType: 'flat'
  },
  {
    id: 'part_vbelt_set',
    name: 'Paket V-Belt + Rollers (Khusus Matic)',
    category: 'parts',
    description: 'Penggantian V-Belt, roller, dan grease satu set untuk mengembalikan tarikan awal motor matic Anda.',
    basePrice: 145000,
    pricingType: 'by_category',
    categoryModifiers: {
      'matic_sm': 145000,
      'matic_lg': 195000,
      'bebek': 0,
      'sport': 0
    }
  },

  // Perbaikan Berat
  {
    id: 'heavy_overhaul',
    name: 'Overhaul Mesin (Turun Mesin)',
    category: 'heavy',
    description: 'Dikerjakan di pit khusus, perbaikan menyeluruh silinder, piston, katup, kruk as, serta pembersihan kerak mesin dalam.',
    basePrice: 1000000,
    pricingType: 'by_category',
    categoryModifiers: {
      'matic_sm': 1000000,
      'matic_lg': 1400000,
      'bebek': 880000,
      'sport': 1800000
    }
  }
];

export const GOOGLE_REVIEWS: Testimonial[] = [
  {
    id: '1',
    name: 'Hendra Wijaya',
    motorcycle: 'Honda Vario 160',
    rating: 5,
    text: 'Sangat puas servis di AHASS Inti Motor 1. Mekaniknya ramah, menjelaskan kondisi motor dengan detail sebelum ganti part. Ruang tunggu ber-AC, gratis kopi, dan ada WiFi kencang!',
    date: '1 minggu yang lalu'
  },
  {
    id: '2',
    name: 'Siti Rahmawati',
    motorcycle: 'Honda Scoopy',
    rating: 5,
    text: 'Langganan servis rutin Scoopy di sini sejak 2021. Ruangannya bersih, peralatan modern, dan semua suku cadang dijamin asli HGP. Layanan booking via WhatsApp juga sangat memudahkan, bebas antre lama!',
    date: '3 hari yang lalu'
  },
  {
    id: '3',
    name: 'Budi Santoso',
    motorcycle: 'Honda Supra X 125',
    rating: 5,
    text: 'Bengkel AHASS Magelang terbaik. Mekaniknya tahu apa masalah motor saya yang sebelumnya tersendat-sendat, sekarang tarikannya jadi enteng banget seperti baru lagi. Rekomendasi buat pengguna motor Honda.',
    date: '2 minggu yang lalu'
  },
  {
    id: '4',
    name: 'Rian Pratama',
    motorcycle: 'Honda CB150R Streetfire',
    rating: 4.8,
    text: 'Pelayanan cepat dan transparan. Ada rincian estimasi biaya di awal sebelum pengerjaan dimulai, jadi tidak khawatir biaya membengkak. Pengerjaan rapi, motor dicuci bersih setelah diservis.',
    date: '1 bulan yang lalu'
  }
];

export const FAQS: FAQ[] = [
  {
    id: 'faq1',
    question: 'Apakah suku cadang yang digunakan di AHASS Inti Motor 1 asli?',
    answer: 'Ya, 100% dijamin asli. Sebagai bengkel resmi jaringan AHASS (Authorized Honda Motorcycle Service Station), kami hanya menjual dan menggunakan Honda Genuine Parts (HGP) dan AHM Oil resmi yang dipasok langsung oleh PT Astra Honda Motor.'
  },
  {
    id: 'faq2',
    question: 'Bagaimana cara melakukan Booking Servis agar tidak mengantre?',
    answer: 'Anda dapat melakukan Booking Servis dengan mudah lewat tombol WhatsApp di website ini atau formulir interaktif di bawah. Anda bisa menentukan hari, jam servis, dan keluhan motor Anda. Customer service kami akan memberikan nomor antrean khusus.'
  },
  {
    id: 'faq3',
    question: 'Apakah pengerjaan servis bergaransi?',
    answer: 'Kami menyediakan garansi servis untuk kenyamanan pelanggan. Garansi servis rutin adalah selama 1 minggu atau 500 km (mana yang tercapai lebih dulu) pasca servis, sedangkan garansi servis berat disesuaikan dengan jenis pengerjaan.'
  },
  {
    id: 'faq4',
    question: 'Metode pembayaran apa saja yang diterima di bengkel?',
    answer: 'Kami menerima berbagai metode pembayaran demi kemudahan Anda, mulai dari tunai (cash), kartu debit/kredit, transfer bank, hingga pembayaran cashless/QRIS (GoPay, OVO, ShopeePay, LinkAja).'
  },
  {
    id: 'faq5',
    question: 'Apakah mekanik di AHASS Inti Motor 1 tersertifikasi?',
    answer: 'Tentu saja. Seluruh mekanik kami adalah mekanik ahli yang telah menyelesaikan pelatihan tersertifikasi resmi dari Astra Honda Motor (tingkat TTL / Technical Training Level 1 hingga 3) dan selalu diperbarui mengikuti teknologi motor Honda terbaru.'
  },
  {
    id: 'faq6',
    question: 'Apakah melayani klaim garansi motor Honda baru?',
    answer: 'Ya, kami melayani Kupon Servis Gratis (KSB) / Servis Ganti Oli Gratis yang didapatkan dari pembelian motor baru Honda, asalkan buku servis asli masih aktif dan sesuai dengan ketentuan buku panduan garansi.'
  }
];
