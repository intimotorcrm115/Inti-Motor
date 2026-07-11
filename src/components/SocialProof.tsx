import { motion } from 'motion/react';
import { Star, ShieldAlert, BadgeCheck, Users, Milestone, Award } from 'lucide-react';
import { GOOGLE_REVIEWS } from '../types';

export default function SocialProof() {
  // Simple helper to render star ratings
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;

    for (let i = 0.0; i < 5; i++) {
       stars.push(
         <Star key={i} className={`w-3.5 h-3.5 ${i < fullStars ? 'fill-amber-400 text-amber-400' : 'text-gray-200'} shrink-0`} />
       );
    }
    return stars;
  };

  const statMilestones = [
    {
      id: 'stat1',
      icon: <Users className="w-5 h-5 text-honda-red" />,
      value: '25.000+',
      label: 'Pelanggan Setia',
      desc: 'Pengendara motor Honda aktif di Magelang'
    },
    {
      id: 'stat2',
      icon: <BadgeCheck className="w-5 h-5 text-honda-red" />,
      value: '100% Asli',
      label: 'Honda Genuine Parts',
      desc: 'Suku cadang orisinalitas Astra Honda Motor'
    },
    {
      id: 'stat3',
      icon: <Milestone className="w-5 h-5 text-honda-red" />,
      value: '50+ Tahun',
      label: 'Dedikasi AHASS',
      desc: 'Melayani perawatan motor terpercaya secara turun temurun'
    }
  ];

  return (
    <section className="bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Bento Layout Row Exception: Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Main Title Block */}
          <div className="lg:col-span-12 bg-white rounded-[2rem] p-8 sm:p-10 shadow-md border border-gray-150 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="space-y-2 max-w-2xl text-left">
              <span className="text-honda-red uppercase font-display font-extrabold tracking-widest text-[10px] bg-red-50 px-3 py-1 rounded-full">
                ULASAN GOOGLE MAPS & PRESTASI
              </span>
              <h2 className="font-display font-black text-gray-900 text-2xl sm:text-3xl tracking-tight">
                Reputasi Bintang 5 di Magelang
              </h2>
              <p className="text-gray-500 font-sans text-xs sm:text-sm">
                Transparansi pengerjaan, keramahan staf, dan keaslian komponen menjadikan AHASS Inti Motor 1 bengkel resmi rujukan utama komunitas motor Honda di Jawa Tengah.
              </p>
            </div>
            
            <div className="shrink-0 flex flex-col items-center sm:items-end text-center sm:text-right gap-1 bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <div className="flex items-center gap-1">
                <span className="text-3xl font-black text-gray-900 font-display">4.7</span>
                <span className="text-sm font-semibold text-gray-400">/ 5.0</span>
              </div>
              <div className="flex gap-0.5 mt-0.5">
                {renderStars(4.7)}
              </div>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mt-1">1.679+ Ulasan Aktif</span>
            </div>
          </div>

          {/* Social Proof Reviews (Bento Grid Columns) */}
          {GOOGLE_REVIEWS.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="lg:col-span-3 bg-white p-6 rounded-[2rem] shadow-sm border border-gray-150 flex flex-col justify-between hover:border-honda-red/30 hover:shadow-md transition-all duration-300"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5">
                    {renderStars(review.rating)}
                  </div>
                  <span className="text-[9px] text-gray-400 font-bold font-mono uppercase bg-gray-100 px-2 py-0.5 rounded-full">{review.date}</span>
                </div>
                <p className="text-gray-600 font-sans text-xs leading-relaxed italic">
                  "{review.text}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-honda-red/10 flex items-center justify-center font-bold font-display text-honda-red text-[11px] shrink-0">
                  {review.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div className="min-w-0">
                  <h4 className="font-display font-bold text-gray-800 text-xs truncate">
                    {review.name}
                  </h4>
                  <span className="text-[9px] text-gray-500 font-sans font-medium">
                    Motor: {review.motorcycle}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Stat Milestones (Bento Blocks Col Span 4 each) */}
          {statMilestones.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="lg:col-span-4 bg-white rounded-[2rem] p-6 shadow-sm border border-gray-150 flex items-start gap-4 hover:border-l-4 hover:border-honda-red transition-all"
            >
              <div className="bg-red-50 p-3 rounded-2xl text-honda-red shrink-0 flex items-center justify-center">
                {stat.icon}
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-black text-gray-900 text-xl leading-none">
                  {stat.value}
                </h3>
                <h4 className="font-display font-medium text-gray-800 text-xs tracking-tight uppercase leading-snug">
                  {stat.label}
                </h4>
                <p className="text-gray-500 font-sans text-[11px] leading-relaxed">
                  {stat.desc}
                </p>
              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
