/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Wallet, Star, Shield, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-luk-purple-bg text-slate-300 font-sans border-t border-luk-purple-light/20">
      
      {/* Upper footer area */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Brand identity column */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-luk-purple bg-white flex items-center justify-center p-0.5 shadow-md shrink-0">
              <img 
                src="/images/lucky_family_logo.png?v=2" 
                alt="Mundo Kairós Logo" 
                className="w-full h-full object-contain scale-[1.05]"
              />
            </div>
            <div>
              <span className="font-display font-black text-lg tracking-wide text-white uppercase">Mundo Kairós</span>
              <span className="text-[10px] text-luk-green font-mono block leading-none mt-1 uppercase tracking-wider">Billetera Familiar</span>
            </div>
          </div>
          <p className="text-stone-300 text-xs md:text-sm leading-relaxed max-w-sm font-semibold">
            Creemos que la educación financiera es el mejor regalo que los papás pueden dar a sus hijos para asegurar su prosperidad.
          </p>
        </div>

        {/* Feature links column 1 */}
        <div className="md:col-span-3 space-y-3">
          <h4 className="text-xs font-mono font-bold text-luk-green uppercase tracking-wider">Ventajas de Mundo Kairós</h4>
          <ul className="text-stone-300 text-xs space-y-2 font-bold">
            <li className="flex items-center gap-2">
              <Star className="w-3.5 h-3.5 text-amber-500" />
              Premios y retos lúdicos
            </li>
            <li className="flex items-center gap-2">
              <Shield className="w-3.5 h-3.5 text-luk-green" />
              Validación segura de tareas
            </li>
            <li className="flex items-center gap-2">
              <Wallet className="w-3.5 h-3.5 text-luk-green" />
              Registros visuales amigables
            </li>
          </ul>
        </div>

        {/* Resource links column 2 */}
        <div className="md:col-span-3 space-y-3">
          <h4 className="text-xs font-mono font-bold text-luk-green uppercase tracking-wider">Contacto Familiar</h4>
          <p className="text-stone-300 text-xs leading-relaxed font-bold">
            ¿Tienes sugerencias o te gustaría conectar Mundo Kairós con la escuela de tus hijos?
            <br />
            <span className="text-white block mt-1.5 font-bold">contacto@mundokairos.example</span>
          </p>
        </div>

        {/* Scroll back up column */}
        <div className="md:col-span-1 flex justify-end">
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-xl bg-luk-purple hover:bg-luk-purple-light hover:text-white text-[#F2F0E9] flex items-center justify-center transition-colors cursor-pointer border border-luk-purple-light/20"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>

      </div>

      {/* Lower copyright bar */}
      <div className="bg-luk-purple-dark border-t border-luk-purple-light/10 py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-stone-400 font-bold">
          <p>© 2026 Mundo Kairós. Todos los derechos reservados. Diseñado para la prosperidad e inteligencia financiera de la infancia.</p>
          <div className="flex gap-4">
            <span className="hover:text-stone-300 cursor-pointer">Seguridad de Datos</span>
            <span>•</span>
            <span className="hover:text-stone-300 cursor-pointer">Guía de Padres</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
