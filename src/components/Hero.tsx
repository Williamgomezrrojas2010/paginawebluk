/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowDown, Sparkles } from 'lucide-react';

export default function Hero() {
  const handleScrollToSim = () => {
    const element = document.getElementById('conoce-a-luky');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen pt-32 pb-20 px-4 md:px-8 bg-gradient-to-tr from-[#E8FFF5] via-[#F7F5FC] to-[#FFFFFF] overflow-hidden flex flex-col justify-center animate-fade-in"
    >
      {/* Soft ambient glowing shapes behind matching Image 4 background */}
      <div className="absolute top-[15%] right-[-15%] w-[55%] h-[60%] bg-luk-green/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[5%] left-[-15%] w-[50%] h-[55%] bg-luk-purple-light/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column representing headings of Image 4 */}
        <div className="lg:col-span-7 text-left space-y-6 md:pr-4">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: -15 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-luk-purple-light/5 border border-luk-purple-light/15 px-3.5 py-1.5 rounded-full text-xs font-bold text-luk-purple-light"
          >
            <Sparkles className="w-3.5 h-3.5 text-luk-purple" />
            ¡Diseña hoy el futuro próspero de tus hijos con el poder del juego! 🚀✨
          </motion.div>

          <div className="space-y-4">
            {/* Title exact wording match with Image 4 but centered on the new family wallet concept */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-black text-luk-purple leading-[1.1] tracking-tight"
            >
              Educa con el ejemplo, ahorra jugando y{' '}
              <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-luk-purple-light to-luk-green block mt-3">
                ¡diseña su mañana próspero! 🚀
              </span>
            </motion.h1>

            {/* Description exact wording match with Image 4 improved under the new concept */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-600 font-sans text-base md:text-lg leading-relaxed max-w-2xl font-semibold"
            >
              Mundo Kairós es la billetera familiar que convierte la educación financiera en un emocionante juego de metas reales. Enseña a tus hijos el valor del esfuerzo y del ahorro con misiones cotidianas, mientras los guías con amor en un entorno 100% seguro. ¡Empieza hoy su camino al éxito y la prosperidad familiar!
            </motion.p>
          </div>

          {/* Action Trigger Buttons */}
          <div className="space-y-3 pt-2">
            <span className="text-xs font-mono font-bold text-luk-purple-light block uppercase tracking-wider">
              🚀 ¡Dale a tus hijos el superpoder del ahorro hoy! Únete a miles de familias inteligentes:
            </span>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4"
            >
              {/* Google Play Store button */}
              <a
                href="https://play.google.com/store"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 bg-[#121829] hover:bg-[#1B0E44] text-white border-2 border-luk-purple/20 hover:border-luk-green font-sans px-7 py-3.5 rounded-2xl shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shrink-0"
              >
                {/* Google Play Triangle Logo SVG */}
                <svg className="w-6 h-6 text-white shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 5.27v13.46c0 .88.75 1.57 1.63 1.4L15.3 12.3 4.63 4.47A1.47 1.47 0 0 0 3 5.27zm13.1 6.37l-4.14-3.05 8.13 6.01a1.05 1.05 0 0 0 .01-1.78l-4-3.18zm-2.88 1.4l-4.66-3.41L3.9 19.34l10.32-6.3z" />
                </svg>
                <div className="text-left leading-none">
                  <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-widest">Disponible en</span>
                  <span className="text-sm font-extrabold text-white block mt-0.5">Google Play</span>
                </div>
              </a>

              {/* Apple App Store button */}
              <a
                href="https://apps.apple.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 bg-[#121829] hover:bg-[#1B0E44] text-white border-2 border-luk-purple/20 hover:border-luk-green font-sans px-7 py-3.5 rounded-2xl shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shrink-0"
              >
                {/* Apple Logo SVG */}
                <svg className="w-6 h-6 text-white shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.22.67-2.94 1.5-.64.73-1.2 1.87-1.05 2.97 1.1.09 2.23-.55 2.9-1.41z" />
                </svg>
                <div className="text-left leading-none">
                  <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-widest">Consíguelo en el</span>
                  <span className="text-sm font-extrabold text-white block mt-0.5">App Store</span>
                </div>
              </a>
            </motion.div>
          </div>

          {/* Parents Trust checklist line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="pt-6 flex items-center gap-6 text-xs text-slate-400 font-mono"
          >
            <span>🛡️ 100% SEGURO PARA LA FAMILIA</span>
            <span>⭐ RECOMENDADO POR EDUCADORES</span>
          </motion.div>

        </div>

        {/* Right Column representing illustration panel of Image 4 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: 'spring' }}
          className="lg:col-span-5 flex justify-center items-center relative mt-6 lg:mt-0"
        >
          {/* Circular soft halo background graphic similar to Image 4 shadows */}
          <div className="absolute w-[280px] h-[280px] bg-sky-200/20 rounded-full blur-3xl -z-10 animate-pulse-soft" />
          <div className="absolute w-[220px] h-[220px] bg-luk-green/35 rounded-full blur-2xl -z-10 animate-float-slow" />
          
          {/* Drawing Lucky Family group portrait banner */}
          <motion.div
            whileHover={{ scale: 1.05, y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            className="cursor-pointer select-none max-w-full w-[440px] z-10 animate-float-medium"
          >
            <img 
              src="/images/lucky_family_banner.png?v=2" 
              alt="Familia Lucky Celebrando" 
              className="w-full object-contain filter drop-shadow-[0_15px_30px_rgba(40,16,109,0.15)]"
            />
          </motion.div>

          {/* Small floating action indicators for gamified feel */}
          <motion.div
            className="absolute -top-4 -right-2 bg-white border-2 border-luk-purple px-3 py-1.5 rounded-xl shadow-lg font-mono text-[10px] font-bold text-luk-purple"
            animate={{ y: [-4, 4, -4] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            📈 Mesada: +$20.00
          </motion.div>

          <motion.div
            className="absolute bottom-8 -left-10 bg-white border-2 border-luk-purple px-3 py-1.5 rounded-xl shadow-lg font-mono text-[10px] font-bold text-[#FF6B4A]"
            animate={{ y: [3, -3, 3] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          >
            🎯 Meta: 80% Logrado
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}

