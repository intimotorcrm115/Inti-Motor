import { useState, useEffect } from 'react';
import { Menu, X, Phone, Settings, ShieldCheck, MapPin } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#herosection' },
    { name: 'Layanan', href: '#services' },
    { name: 'Estimasi Biaya', href: '#estimator' },
    { name: 'Hubungi Kami', href: '#contact' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-honda-dark/95 backdrop-blur-md shadow-lg border-b border-white/10 py-3'
          : 'bg-gradient-to-b from-black/80 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14">
          
          {/* Logo & Branding */}
          <div className="flex items-center space-x-3">
            {/* Red Badge resembling AHASS Official Logo */}
            <div className="flex items-center space-x-1.5 bg-honda-red text-white py-1 px-3 rounded-md font-display font-bold tracking-tight text-shadow-sm pointer-events-none">
              <span className="text-sm">AHASS</span>
              <span className="text-[10px] bg-white text-honda-red px-1 rounded font-extrabold">08123</span>
            </div>
            
            <div className="flex flex-col">
              <div className="flex items-center space-x-1">
                <span className="text-white font-display font-extrabold text-base tracking-tight leading-none">
                  INTI MOTOR 1
                </span>
              </div>
              <span className="text-shadow-sm text-[10px] text-gray-300 font-sans tracking-widest font-semibold leading-none mt-1">
                BENGKEL RESMI HONDA
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-200 hover:text-honda-red-hover hover:text-red-500 transition-colors duration-200 cursor-pointer"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <a
              href="tel:085290427290"
              className="flex items-center space-x-1.5 text-xs text-gray-300 hover:text-white transition-colors py-1.5 px-3 border border-gray-600 rounded-lg"
            >
              <Phone className="w-3.5 h-3.5 text-honda-red" />
              <span>62-8529-0427-290</span>
            </a>
            
            <button
              id="nav-booking-btn"
              onClick={onOpenBooking}
              className="bg-honda-red hover:bg-red-700 text-white font-display font-semibold text-xs tracking-wide py-2 px-4 rounded-lg shadow-md transition-all duration-200 cursor-pointer"
            >
              Booking Servis
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-300 hover:text-white hover:bg-gray-800 focus:outline-none"
              aria-expanded="false"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden ${isOpen ? 'block' : 'hidden'}`}>
        <div className="px-2 pt-2 pb-4 space-y-1 bg-honda-dark/95 border-b border-white/15 backdrop-blur-lg">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded-md text-base font-semibold text-gray-200 hover:text-white hover:bg-gray-800"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 pb-2 border-t border-gray-800 px-3 flex flex-col space-y-3">
            <a
              href="tel:085290427290"
              className="flex items-center space-x-3 text-sm text-gray-300 hover:text-white py-2"
            >
              <Phone className="w-4 h-4 text-honda-red" />
              <span>Hubungi: 62-8529-0427-290</span>
            </a>
            <button
              id="mobile-nav-booking-btn"
              onClick={() => {
                setIsOpen(false);
                onOpenBooking();
              }}
              className="w-full bg-honda-red hover:bg-red-700 text-white font-display font-semibold text-center py-2.5 rounded-lg shadow-md transition-all duration-200"
            >
              Booking Servis Sekarang
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
