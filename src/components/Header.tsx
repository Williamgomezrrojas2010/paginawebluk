/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, ArrowDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Monitor screen scroll to add subtle card shadows
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Helper smooth scroll handler
  const handleScrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-8 py-3.5 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_4px_20px_rgba(60,33,139,0.05)] border-b border-luk-purple/10'
          : 'bg-[#F7F5FC]/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left Side: Brand Logo (Drawing the family group portrait logo) */}
        <div 
          onClick={() => handleScrollTo('inicio')} 
          className="flex items-center gap-3 cursor-pointer group active:scale-95 transition-transform shrink-0"
        >
          {/* Family circular avatar brand logo */}
          <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-luk-purple bg-white flex items-center justify-center p-0.5 shadow-md shrink-0">
            <img 
              src="/images/lucky_family_logo.png?v=2" 
              alt="Mundo Kairós Logo" 
              className="w-full h-full object-contain scale-[1.05] transition-transform duration-300 group-hover:scale-[1.12]"
            />
          </div>

          <div>
            <div className="flex items-baseline">
              <span className="font-display font-black text-xl tracking-tight text-luk-purple leading-none uppercase">Mundo Kairós</span>
            </div>
            <span className="text-[9px] font-black font-sans text-luk-green-hover uppercase tracking-widest block leading-none mt-1">
              Billetera Familiar
            </span>
          </div>
        </div>

        {/* Center: Desktop Navigation links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-bold text-luk-purple-light">
          <button
            onClick={() => handleScrollTo('inicio')}
            className="hover:text-luk-purple cursor-pointer transition-colors relative group py-1"
          >
            Inicio
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-luk-purple transition-all group-hover:w-full" />
          </button>
          <button
            onClick={() => handleScrollTo('ventajas')}
            className="hover:text-luk-purple cursor-pointer transition-colors relative group py-1"
          >
            Ventajas
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-luk-purple transition-all group-hover:w-full" />
          </button>
          <button
            onClick={() => handleScrollTo('conoce-a-luky')}
            className="hover:text-luk-purple cursor-pointer transition-colors relative group py-1"
          >
            La Familia Kai
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-luk-purple transition-all group-hover:w-full" />
          </button>
          <button
            onClick={() => handleScrollTo('prosperidad')}
            className="hover:text-luk-purple cursor-pointer transition-colors relative group py-1"
          >
            Prosperidad
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-luk-purple transition-all group-hover:w-full" />
          </button>
        </nav>

        {/* Right Side: Google Play and App Store links side-by-side */}
        <div className="hidden md:flex items-center gap-3">
          {/* Google Play Header Link */}
          <a
            href="https://play.google.com/store"
            target="_blank"
            rel="noopener noreferrer"
            title="Descargar en Google Play"
            className="w-10 h-10 rounded-full border-2 border-luk-purple bg-luk-green hover:bg-luk-green-hover text-luk-purple flex items-center justify-center cursor-pointer transition-all hover:scale-110 active:scale-95 shadow-md shrink-0"
          >
            {/* Google Play Triangle SVG */}
            <svg className="w-4.5 h-4.5 text-luk-purple" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 5.27v13.46c0 .88.75 1.57 1.63 1.4L15.3 12.3 4.63 4.47A1.47 1.47 0 0 0 3 5.27zM16.1 11.64l-4.14-3.05 8.13 6.01c.54.4.54 1.38.01 1.78l-4-3.18zM13.22 13.04l-4.66-3.41L3.9 19.34l10.32-6.3z" />
            </svg>
          </a>

          {/* App Store Header Link */}
          <a
            href="https://apps.apple.com"
            target="_blank"
            rel="noopener noreferrer"
            title="Descargar en App Store"
            className="w-10 h-10 rounded-full border-2 border-luk-purple bg-luk-green hover:bg-luk-green-hover text-luk-purple flex items-center justify-center cursor-pointer transition-all hover:scale-110 active:scale-95 shadow-md shrink-0"
          >
            {/* Apple Logo SVG */}
            <svg className="w-4.5 h-4.5 text-luk-purple" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.22.67-2.94 1.5-.64.73-1.2 1.87-1.05 2.97 1.1.09 2.23-.55 2.9-1.41z" />
            </svg>
          </a>
        </div>

        {/* Responsive Mobile Hamburger Button */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1 border-2 border-luk-purple text-luk-purple rounded-xl bg-slate-50 hover:bg-slate-100"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Hamburger Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t-2 border-luk-purple bg-white px-4 py-6 mt-4 rounded-2xl flex flex-col gap-4 shadow-xl text-left"
          >
             <button
              onClick={() => handleScrollTo('inicio')}
              className="text-sm font-bold text-luk-purple hover:bg-luk-green-light py-2.5 px-4 rounded-xl text-left"
            >
              🚀 Inicio
            </button>
            <button
              onClick={() => handleScrollTo('ventajas')}
              className="text-sm font-bold text-luk-purple hover:bg-luk-green-light py-2.5 px-4 rounded-xl text-left"
            >
              💎 Ventajas
            </button>
            <button
              onClick={() => handleScrollTo('conoce-a-luky')}
              className="text-sm font-bold text-luk-purple hover:bg-luk-green-light py-2.5 px-4 rounded-xl text-left"
            >
              👨‍👩‍👧‍👦 La Familia Kai
            </button>
            <button
              onClick={() => handleScrollTo('prosperidad')}
              className="text-sm font-bold text-luk-purple hover:bg-luk-green-light py-2.5 px-4 rounded-xl text-left"
            >
              📈 Prosperidad
            </button>

            {/* CTA action pills inside phone drawer */}
            <div className="flex gap-3 mt-2">
              <a
                href="https://play.google.com/store"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-luk-green hover:bg-luk-green-hover text-luk-purple font-black text-center text-xs py-3 rounded-xl border-2 border-luk-purple cursor-pointer transition-all hover:scale-103 active:scale-97 flex items-center justify-center gap-2"
              >
                📲 Google Play
              </a>
              <a
                href="https://apps.apple.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-luk-green hover:bg-luk-green-hover text-luk-purple font-black text-center text-xs py-3 rounded-xl border-2 border-luk-purple cursor-pointer transition-all hover:scale-103 active:scale-97 flex items-center justify-center gap-2"
              >
                🍎 App Store
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}

