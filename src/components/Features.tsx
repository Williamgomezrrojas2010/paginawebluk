/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDown, Coins, Trophy, Sparkles, TrendingUp, CalendarCheck, BellRing, ArrowUpRight } from 'lucide-react';

type Audience = 'hijos' | 'padres';

interface FeatureCardInfo {
  number: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
  footerText: string;
  link: string;
}

export default function Features() {
  const [activeTab, setActiveTab] = useState<Audience>('hijos');

  const featuresData: Record<Audience, FeatureCardInfo[]> = {
    hijos: [
      {
        number: '01',
        title: 'Control de tu Mesada 💰',
        desc: '¡Haz del ahorro tu superpoder para cumplir tus sueños! Registra tus propios gastos en categorías divertidas creadas con el corazón por ti, mira cómo florece tu alcancía en tiempo real y aprende a tomar decisiones inteligentes de forma sencilla y alegre. ¡Haz clic y pruébalo en nuestro simulador familiar!',
        icon: <Coins className="w-5 h-5 text-luk-green" />,
        footerText: '📊 Billetera de Ensueño',
        link: '#control-de-gastos'
      },
      {
        number: '02',
        title: 'Misiones y Retos 🎮',
        desc: '¡Ahorrar es una aventura en equipo! Elige tu gran meta (¡como esa patineta o bici que tanto deseas!), completa misiones divertidas en casa asignadas por tus papás y recibe recompensas con lluvias de felicidad y confeti. ¡Prueba a simular tus retos ahora y empieza a crecer!',
        icon: <Trophy className="w-5 h-5 text-luk-green" />,
        footerText: '🏆 Recompensas con Amor',
        link: '#conoce-a-luky'
      },
      {
        number: '03',
        title: 'Kairós AI Coach 🤖',
        desc: '¡Tu cariñoso tutor inteligente de bolsillo! Resuelve tus dudas con consejos mágicos y entretenidos sobre cómo multiplicar tu dinero, tomar decisiones sabias y prepararte para un gran futuro lleno de prosperidad. ¡Pregúntale a tu coach interactivo hoy mismo!',
        icon: <Sparkles className="w-5 h-5 text-luk-green" />,
        footerText: '💡 IA y Sabiduría Familiar',
        link: '#conoce-a-luky'
      }
    ],
    padres: [
      {
        number: '01',
        title: 'Presupuesto 📊',
        desc: '¡Educa con el ejemplo de forma ultra sencilla! Lleva el control de tus propios gastos reales y conecta tus notificaciones bancarias para que se carguen automáticamente a tu presupuesto familiar. Una herramienta potente y fácil de usar para guiar a tus hijos con tus acciones cotidianas y construir juntos hábitos de prosperidad. ¡Haz clic y simula tu presupuesto!',
        icon: <TrendingUp className="w-5 h-5 text-luk-green" />,
        footerText: '🛡️ Tranquilidad y Confianza',
        link: '#control-de-gastos'
      },
      {
        number: '02',
        title: 'Gestor de Incentivos 📑',
        desc: 'Premia la constancia de tus pequeños y enséñales el valor del esfuerzo. Pacta los montos de mesada, aprueba sus sueños de ahorro y asígnales tareas del hogar de forma lúdica, convirtiendo el esfuerzo diario en orgullo familiar.',
        icon: <CalendarCheck className="w-5 h-5 text-luk-green" />,
        footerText: '🤝 Hábitos e Inspiración',
        link: '#conoce-a-luky'
      },
      {
        number: '03',
        title: 'Bolsa 💰',
        desc: 'Permite que el niño defina sus propias metas de ahorro en valor y tiempo, mientras tú como papá premias esa constancia con incentivos especiales, inculcando el poderoso concepto de interés compuesto desde pequeños. ¡Haz clic para usar la Calculadora de Prosperidad!',
        icon: <BellRing className="w-5 h-5 text-luk-green" />,
        footerText: '📊 Prosperidad Infantil',
        link: '#prosperidad'
      }
    ]
  };

  return (
    <section id="ventajas" className="py-24 px-4 md:px-8 bg-white text-center relative overflow-hidden flex flex-col justify-center items-center">
      {/* Decorative organic paths resembling minerals */}
      <div className="absolute top-[10%] left-[-2%] w-1.5 h-[60%] bg-luk-green opacity-30 rounded-full" />
      <div className="absolute bottom-[20%] right-[-2%] w-1.5 h-[50%] bg-luk-purple-light opacity-20 rounded-full" />

      {/* Title block */}
      <div className="max-w-4xl mx-auto mb-10">
        <h2 className="text-3xl md:text-5xl font-extrabold text-luk-purple tracking-tight leading-tight">
          ¡Desbloquea el potencial financiero de <span className="text-transparent bg-clip-text bg-gradient-to-r from-luk-purple to-luk-green">toda tu familia! 🚀</span>
        </h2>
        
        <p className="mt-5 text-slate-500 font-sans text-base max-w-2xl mx-auto font-bold">
          Convertimos la educación financiera en retos emocionantes, hábitos con propósito y sueños conquistados en familia. ¡El momento de sembrar su éxito es hoy!
        </p>
      </div>

      {/* Audience selector tabs with custom sliding background pill */}
      <div className="inline-flex bg-[#3C218B]/5 p-2 rounded-3xl border border-luk-purple/10 mb-16 relative z-10 gap-2 max-w-full flex-wrap justify-center">
        {/* Hijos button */}
        <button
          onClick={() => setActiveTab('hijos')}
          className={`relative z-20 flex flex-col items-center justify-center px-8 md:px-10 py-3 rounded-2xl transition-all duration-300 cursor-pointer ${
            activeTab === 'hijos'
              ? 'text-luk-purple font-black'
              : 'text-luk-purple-light hover:text-luk-purple font-bold'
          }`}
        >
          {activeTab === 'hijos' && (
            <motion.div
              layoutId="activeFeatureTab"
              className="absolute inset-0 bg-luk-green rounded-2xl shadow-md border border-luk-purple/10"
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            />
          )}
          <span className="relative z-10 text-sm md:text-base flex items-center gap-2">
            👦👧 Para los Hijos (Luk y Ki)
          </span>
          <span className={`relative z-10 text-[10px] uppercase tracking-wider block mt-0.5 opacity-80 ${
            activeTab === 'hijos' ? 'text-luk-purple/85' : 'text-luk-purple-light/70'
          }`}>
            Aprende jugando y ahorra
          </span>
        </button>

        {/* Padres button */}
        <button
          onClick={() => setActiveTab('padres')}
          className={`relative z-20 flex flex-col items-center justify-center px-8 md:px-10 py-3 rounded-2xl transition-all duration-300 cursor-pointer ${
            activeTab === 'padres'
              ? 'text-luk-green font-black'
              : 'text-luk-purple-light hover:text-luk-purple font-bold'
          }`}
        >
          {activeTab === 'padres' && (
            <motion.div
              layoutId="activeFeatureTab"
              className="absolute inset-0 bg-luk-purple rounded-2xl shadow-md border border-luk-purple"
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            />
          )}
          <span className="relative z-10 text-sm md:text-base flex items-center gap-2">
            👨‍👩‍👧‍👦 Para los Padres (Sr. y Sra. Kai)
          </span>
          <span className={`relative z-10 text-[10px] uppercase tracking-wider block mt-0.5 opacity-85 ${
            activeTab === 'padres' ? 'text-luk-green/90' : 'text-luk-purple-light/70'
          }`}>
            Seguridad y tranquilidad
          </span>
        </button>
      </div>

      {/* Grid structure with transition animations */}
      <div className="w-full max-w-7xl mx-auto px-2 relative z-10 min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {featuresData[activeTab].map((card, idx) => (
              <motion.a
                key={card.number}
                href={card.link}
                whileHover={{ y: -12, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="group relative awwwards-card border-2 border-luk-purple/10 p-8 pt-12 rounded-3xl text-left flex flex-col justify-between hover:bg-white hover:shadow-[0_25px_50px_-12px_rgba(60,33,139,0.08)] hover:border-luk-purple-light/30 transition-all duration-500 cursor-pointer block"
              >
                {/* Top Badge shape (purple background with neon text) */}
                <div className="absolute top-[-20px] left-[30px] flex items-center justify-between">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="bg-luk-purple text-luk-green font-display font-black text-sm px-5 py-2.5 rounded-2xl border-2 border-luk-purple flex items-center gap-2 shadow-sm uppercase shrink-0"
                  >
                    <span>{card.number}</span>
                    <span className="opacity-40 select-none">|</span>
                    {card.icon}
                  </motion.div>
                </div>

                {/* Replicating the core text block */}
                <div className="mt-4 flex-1">
                  <h3 className="font-display font-extrabold text-xl md:text-2xl text-luk-purple tracking-tight mb-4">
                    {card.title}
                  </h3>
                  <p className="font-sans text-slate-500 text-sm md:text-sm leading-relaxed font-semibold">
                    {card.desc}
                  </p>
                </div>

                {/* Interactive footer card hint */}
                <div className="mt-8 pt-4 border-t border-luk-purple/10 flex items-center justify-between text-xs text-luk-purple font-black">
                  <span>{card.footerText}</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 font-mono text-[10px] text-luk-green-hover">
                    PROBAR AHORA <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

    </section>
  );
}

