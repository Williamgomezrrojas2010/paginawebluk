/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Target, Shield, Flame, BookOpen } from 'lucide-react';
import LukyPocket from './LukyPocket';

export default function Mission() {
  const values = [
    { name: 'Prosperidad', desc: 'Cosechar paciencia. Enseñarles que cada gran meta requiere dedicación, celebrando en familia el logro de su constancia.', icon: <Flame className="w-5 h-5 text-luk-green" /> },
    { name: 'Seguridad', desc: 'Un refugio de confianza. Un entorno digital cerrado, seguro y supervisado con infinito cariño por ti.', icon: <Shield className="w-5 h-5 text-luk-green" /> },
    { name: 'Diversión', desc: 'Aprender sonriendo. Retos lúdicos y reacciones emotivas de Luky que transforman la mesada en alegría diaria.', icon: <Target className="w-5 h-5 text-luk-green" /> },
    { name: 'Educación', desc: 'Hablar su propio idioma. Convertimos conceptos complejos en juegos interactivos que recordarás toda la vida.', icon: <BookOpen className="w-5 h-5 text-luk-green" /> }
  ];

  return (
    <section className="py-24 px-4 md:px-8 bg-[#F7F5FC] text-center relative overflow-hidden">
      
      <div className="max-w-6xl mx-auto">
        
        {/* Title exactly reproducing Image 1 header styling */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-luk-purple tracking-tight leading-tight">
            Sembrando las semillas de su <span className="text-transparent bg-clip-text bg-gradient-to-r from-luk-purple to-luk-green">libertad y prosperidad 🌟</span>
          </h2>
          
          <p className="mt-5 text-slate-500 font-sans text-sm md:text-base leading-relaxed max-w-3xl mx-auto font-bold">
            Educar sobre finanzas hoy es garantizar un mañana libre y pleno. Con valores de{' '}
            <strong className="text-luk-purple font-bold">Prosperidad</strong>,{' '}
            <strong className="text-luk-purple font-bold">Seguridad</strong>,{' '}
            <strong className="text-luk-purple font-bold">Diversión</strong> y{' '}
            <strong className="text-luk-purple font-bold">Propósito</strong>, Mundo Kairós es el puente perfecto para que tus hijos den sus primeros pasos financieros de tu mano, sintiéndose ganadores en cada meta.
          </p>
        </div>

        {/* Gallery: 4 family members, each completing an objective (no hardcoded tight heights, guaranteed visible texts) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch max-w-7xl mx-auto mt-12 mb-16">
          
          {/* Card 1: Luk Kai (Hijo) */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -12, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0 }}
            className="awwwards-card border-2 border-luk-purple/10 bg-white p-6 rounded-3xl min-h-[420px] flex flex-col justify-between items-center relative overflow-hidden hover:shadow-[0_25px_50px_rgba(0,242,153,0.12)] hover:border-luk-green/30 transition-all duration-500"
          >
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-luk-green" />

            <div className="w-[140px] h-[160px] flex items-center justify-center scale-95 mt-2 shrink-0">
              <LukyPocket
                role="hijo"
                expression="happy"
                isFloating={true}
              />
            </div>

            <div className="text-center w-full mt-4 flex-1 flex flex-col justify-end space-y-1">
              <h4 className="font-display font-black text-base text-luk-purple leading-tight">Luk Kai (Hijo)</h4>
              <span className="text-[10px] text-luk-purple-light font-mono uppercase font-black tracking-wider leading-none">Registro de Gastos</span>
              <p className="text-[11px] text-slate-500 leading-relaxed font-bold font-sans mt-2">
                Aprende el control de su mesada clasificando sus gastos diarios en categorías ilustradas y divertidas, forjando disciplina desde pequeño.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Ki Kai (Hija) */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -12, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.08 }}
            className="awwwards-card border-2 border-luk-purple/10 bg-white p-6 rounded-3xl min-h-[420px] flex flex-col justify-between items-center relative overflow-hidden hover:shadow-[0_25px_50px_rgba(255,107,74,0.12)] hover:border-[#FF6B4A]/30 transition-all duration-500"
          >
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#FF6B4A]" />

            <div className="w-[140px] h-[160px] flex items-center justify-center scale-95 mt-2 shrink-0">
              <LukyPocket
                role="hija"
                expression="happy"
                isFloating={true}
              />
            </div>

            <div className="text-center w-full mt-4 flex-1 flex flex-col justify-end space-y-1">
              <h4 className="font-display font-black text-base text-luk-purple leading-tight">Ki Kai (Hija)</h4>
              <span className="text-[10px] text-luk-purple-light font-mono uppercase font-black tracking-wider leading-none">Ahorro por Metas</span>
              <p className="text-[11px] text-slate-500 leading-relaxed font-bold font-sans mt-2">
                Define objetivos claros de mediano y largo plazo, separando sus finanzas personales con autonomía y perseverancia creativa.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Sr. Kai (Papá) */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -12, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.16 }}
            className="awwwards-card border-2 border-luk-purple/10 bg-white p-6 rounded-3xl min-h-[420px] flex flex-col justify-between items-center relative overflow-hidden hover:shadow-[0_25px_50px_rgba(56,189,248,0.12)] hover:border-sky-400/30 transition-all duration-500"
          >
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-sky-400" />

            <div className="w-[140px] h-[160px] flex items-center justify-center scale-95 mt-2 shrink-0">
              <LukyPocket
                role="papa"
                expression="happy"
                isFloating={true}
              />
            </div>

            <div className="text-center w-full mt-4 flex-1 flex flex-col justify-end space-y-1">
              <h4 className="font-display font-black text-base text-luk-purple leading-tight">Sr. Kai (Papá)</h4>
              <span className="text-[10px] text-luk-purple-light font-mono uppercase font-black tracking-wider leading-none">Guía y Ejemplo</span>
              <p className="text-[11px] text-slate-500 leading-relaxed font-bold font-sans mt-2">
                Lleva el control de su presupuesto familiar diario de forma ultra sencilla, conectando alertas automáticas para guiar con sus acciones.
              </p>
            </div>
          </motion.div>

          {/* Card 4: Sra. Kai (Mamá) */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -12, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.24 }}
            className="awwwards-card border-2 border-luk-purple/10 bg-white p-6 rounded-3xl min-h-[420px] flex flex-col justify-between items-center relative overflow-hidden hover:shadow-[0_25px_50px_rgba(232,121,249,0.12)] hover:border-fuchsia-400/30 transition-all duration-500"
          >
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-fuchsia-400" />

            <div className="w-[140px] h-[160px] flex items-center justify-center scale-95 mt-2 shrink-0">
              <LukyPocket
                role="mama"
                expression="happy"
                isFloating={true}
              />
            </div>

            <div className="text-center w-full mt-4 flex-1 flex flex-col justify-end space-y-1">
              <h4 className="font-display font-black text-base text-luk-purple leading-tight">Sra. Kai (Mamá)</h4>
              <span className="text-[10px] text-luk-purple-light font-mono uppercase font-black tracking-wider leading-none">Metas en Familia</span>
              <p className="text-[11px] text-slate-500 leading-relaxed font-bold font-sans mt-2">
                Configura alcancías compartidas para lograr grandes metas y viajes colaborativos, celebrando con alegría cada ahorro alcanzado.
              </p>
            </div>
          </motion.div>

        </div>

        {/* Small grid of key educational highlights based on LUK values (Staggered Entrance reveal) */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12
              }
            }
          }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20 max-w-5xl mx-auto"
        >
          {values.map((v) => (
            <motion.div
              key={v.name}
              variants={{
                hidden: { opacity: 0, y: 30, scale: 0.95 },
                visible: { 
                  opacity: 1, 
                  y: 0, 
                  scale: 1,
                  transition: { type: 'spring', stiffness: 100, damping: 15 }
                }
              }}
              whileHover={{ 
                y: -10, 
                scale: 1.03,
                boxShadow: "0 20px 40px rgba(60,33,139,0.08)",
                borderColor: "rgba(124,58,237,0.2)"
              }}
              className="p-5 rounded-2xl border border-luk-purple/10 bg-white text-left shadow-sm transition-all duration-300 group cursor-pointer relative overflow-hidden"
            >
              {/* Subtle top indicator glow */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-luk-green to-luk-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <motion.div 
                whileHover={{ rotate: [0, 8, -8, 0] }}
                transition={{ duration: 0.4 }}
                className="w-10 h-10 rounded-xl bg-luk-purple/10 flex items-center justify-center mb-4 transition-colors duration-300 group-hover:bg-luk-purple group-hover:text-white"
              >
                <div className="text-luk-purple group-hover:text-white transition-colors duration-300">
                  {v.icon}
                </div>
              </motion.div>
              <h5 className="font-display font-black text-sm text-luk-purple uppercase tracking-wider">{v.name}</h5>
              <p className="text-[11.5px] text-slate-500 font-sans mt-2.5 leading-relaxed font-bold">{v.desc}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>

    </section>
  );
}

