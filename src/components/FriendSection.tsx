/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Sparkles } from 'lucide-react';
import LukyPocket from './LukyPocket';
import { LukyExpression } from '../types';

type CharacterKey = 'hijo' | 'hija' | 'papa' | 'mama';

interface CharacterInfo {
  role: CharacterKey;
  name: string;
  avatarSrc: string;
  displayName: string;
  tagline: string;
  description: string;
  expression: LukyExpression;
  speech: string;
  bulletPoints: string[];
  themeColor: string;
  accentColor: string;
  borderColor: string;
  glowColor: string;
}

export default function FriendSection() {
  const [activeChar, setActiveChar] = useState<CharacterKey>('hijo');

  const characters: Record<CharacterKey, CharacterInfo> = {
    hijo: {
      role: 'hijo',
      name: 'Luk Kai (Hijo)',
      avatarSrc: '/images/luk_happy.png',
      displayName: 'Luk Kai, el Ahorrador Alegre 💚',
      tagline: '¡Tu tierno compañero de juegos y aventuras!',
      description: 'El compañero alegre que inspira a los niños a descubrir el valor del dinero con una sonrisa. Transforma el ahorro en un emocionante juego lleno de metas, retos y complicidad familiar.',
      expression: 'happy',
      speech: '¡Hola! Soy Luk Kai. ¡Qué felicidad hacer realidad nuestros sueños en familia! 💚',
      bulletPoints: [
        'Alcancía digital mágica para recibir su mesada automática y ver florecer sus pequeños ahorros.',
        'Creador de Sueños: define metas reales (como una bici o consola) y las tareas del hogar para lograrlas.',
        'Conversaciones con Kairós AI Coach para recibir consejos cariñosos de finanzas de manera interactiva.',
        'Visualizador de progresos amigable que celebra cada moneda guardada con total entusiasmo.'
      ],
      themeColor: 'text-luk-green',
      accentColor: 'bg-luk-green',
      borderColor: 'border-luk-green',
      glowColor: 'bg-luk-green/20',
    },
    hija: {
      role: 'hija',
      name: 'Ki Kai (Hija)',
      avatarSrc: '/images/daughter_happy.png',
      displayName: 'Ki Kai, la Emprendedora Creativa 🌸',
      tagline: '¡Perseverancia, constancia y grandes sueños!',
      description: 'Creativa y sumamente perseverante. Le apasiona planificar sus sueños paso a paso, inspirando a tus hijos a ser constantes y creer en sus propias ideas para cambiar su mundo.',
      expression: 'happy',
      speech: '¡Hola! Soy Ki Kai. ¡Con constancia y amor, ningún sueño es demasiado grande! 🌸',
      bulletPoints: [
        'Monedero y alcancía independiente para cultivar su autonomía y separar sus finanzas personales.',
        'Propuestas de retos semanales dinámicos que valoran su iniciativa con bonificaciones especiales.',
        'Calendario interactivo de bienestar para marcar sus compromisos and ver el fruto de su propio esfuerzo.',
        'Dashboard visual con gráficos ilustrativos y notas divertidas para gestionar su mesada con orgullo.'
      ],
      themeColor: 'text-[#FF6B4A]',
      accentColor: 'bg-[#FF6B4A]',
      borderColor: 'border-[#FF6B4A]',
      glowColor: 'bg-[#FF6B4A]/20',
    },
    papa: {
      role: 'papa',
      name: 'Sr. Kai (Papá)',
      avatarSrc: '/images/father_happy.png',
      displayName: 'Sr. Kai, el Mentor Financiero 👔',
      tagline: '¡Sabiduría, guía y apoyo incondicional!',
      description: 'El mentor sabio y protector. Guía a sus hijos enseñándoles que el dinero es una herramienta de bienestar, celebrando su constancia con recompensas justas y mucho aliento.',
      expression: 'happy',
      speech: '¡Hola! Soy el Sr. Kai. Guío los pasos de mis hijos hacia un futuro próspero y seguro. 👔',
      bulletPoints: [
        'Acompañamiento en tiempo real de los saldos de ahorro, metas y hábitos de tus pequeños gigantes.',
        'Aprobador de retos con amor: evalúa sus planes de ahorro y pacta las bonificaciones semanales.',
        'Gestor de tareas del hogar: asigna responsabilidades diarias que refuerzan su autoestima y constancia.',
        'Mensajes instantáneos y amigables para recordar actividades pendientes con paciencia y apoyo.'
      ],
      themeColor: 'text-sky-400',
      accentColor: 'bg-sky-400',
      borderColor: 'border-sky-400',
      glowColor: 'bg-sky-400/20',
    },
    mama: {
      role: 'mama',
      name: 'Sra. Kai (Mamá)',
      avatarSrc: '/images/mother_happy.png',
      displayName: 'Sra. Kai, la Organizadora Familiar 🎀',
      tagline: '¡Estrategia, unión y celebración del hogar!',
      description: 'El corazón y estrategia del hogar. Une a la familia en metas compartidas (¡como ese viaje soñado!) y desata celebraciones de confeti en pantalla con cada logro alcanzado.',
      expression: 'happy',
      speech: '¡Hola, cielo! Soy la Sra. Kai. Cuidar la prosperidad y unión familiar es mi mayor alegría. 🎀',
      bulletPoints: [
        'Registro transparente y unificado del historial de transacciones y progresos familiares.',
        'Configuración interactiva de mensajería simulada para prepararlos para el mundo financiero real.',
        'Creación de metas colaborativas en familia (como viajes o paseos) con alcancías compartidas.',
        'Lluvia de confeti y animaciones mágicas para celebrar de pie cada logro y reto superado.'
      ],
      themeColor: 'text-fuchsia-400',
      accentColor: 'bg-fuchsia-400',
      borderColor: 'border-fuchsia-400',
      glowColor: 'bg-fuchsia-400/20',
    },
  };

  const currentChar = characters[activeChar];

  return (
    <section id="conoce-a-luky" className="w-full relative overflow-hidden bg-luk-purple">
      
      {/* Background dot mesh vector texture */}
      <div className="absolute inset-0 opacity-10 pointer-events-none select-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-dots" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="var(--color-luk-green)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-dots)" />
        </svg>
      </div>

      {/* Visual columns matching the sharp split style */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[650px] w-full relative z-10">
        
        {/* Left Column: holds the signature 3D pocket character, updating based on active profile selection */}
        <div className="lg:col-span-5 bg-white flex flex-col items-center justify-center p-12 md:p-16 relative min-h-[400px]">
          {/* Vertical Separator Line in active character accent color */}
          <motion.div 
            className="absolute top-0 bottom-0 right-0 w-3 z-20" 
            animate={{ backgroundColor: activeChar === 'hijo' ? '#00F299' : activeChar === 'hija' ? '#FF6B4A' : activeChar === 'papa' ? '#38BDF8' : '#E879F9' }}
            transition={{ duration: 0.4 }}
          />
          
          <div className="absolute top-[8%] left-[10%] opacity-10 text-luk-purple font-mono font-black text-6xl md:text-7xl select-none leading-none">
            {currentChar.name.toUpperCase()}
          </div>

          {/* Ambient Glow behind active character */}
          <motion.div
            key={`glow-${activeChar}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`absolute w-[200px] h-[200px] rounded-full blur-[80px] -z-10 ${currentChar.glowColor} animate-pulse-soft`}
            transition={{ duration: 0.5 }}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeChar}
              initial={{ scale: 0.85, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: -15 }}
              transition={{ duration: 0.45, type: 'spring', stiffness: 200 }}
              className="relative"
            >
              {/* Pocket mascot display */}
              <LukyPocket
                role={currentChar.role}
                expression={currentChar.expression}
                isFloating={true}
                scale={1.2}
                speechBubble={currentChar.speech}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Column: details features, personality and qualities with profile selector tabs */}
        <div className="lg:col-span-7 bg-luk-purple-bg text-white p-8 md:p-16 flex flex-col justify-center relative overflow-hidden">
          <div className="relative z-10 max-w-2xl">
            
            {/* Super premium tabs selector */}
            <div className="mb-8 space-y-3">
              <span className="text-xs font-mono font-bold tracking-widest text-luk-green block uppercase">
                👨‍👩‍👧‍👦 Conoce el Corazón del Ecosistema Kairós
              </span>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-luk-purple/30 p-2 rounded-2xl border border-luk-purple/40">
                {(Object.keys(characters) as CharacterKey[]).map((key) => {
                  const char = characters[key];
                  const isActive = activeChar === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setActiveChar(key)}
                      className={`relative flex flex-col items-center gap-2 py-3 px-2 rounded-xl transition-all duration-300 group cursor-pointer ${
                        isActive
                          ? 'bg-luk-purple border border-luk-purple-light/20 shadow-md scale-105'
                          : 'hover:bg-luk-purple/20 border border-transparent'
                      }`}
                    >
                      <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 transition-transform duration-300 group-hover:scale-105 shrink-0 bg-slate-100 flex items-center justify-center shadow-inner"
                           style={{ borderColor: isActive ? (key === 'hijo' ? '#00F299' : key === 'hija' ? '#FF6B4A' : key === 'papa' ? '#38BDF8' : '#E879F9') : 'rgba(255,255,255,0.1)' }}>
                        <img
                          src={char.avatarSrc}
                          alt={char.name}
                          className="w-[120%] h-[120%] object-contain mt-1"
                        />
                      </div>
                      <span className={`text-[11px] font-bold tracking-wide transition-colors ${
                        isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                      }`}>
                        {char.name}
                      </span>
                      {isActive && (
                        <motion.div
                          layoutId="activeTabIndicator"
                          className="absolute -bottom-1 left-1/3 right-1/3 h-1 rounded-full"
                          animate={{ backgroundColor: key === 'hijo' ? '#00F299' : key === 'hija' ? '#FF6B4A' : key === 'papa' ? '#38BDF8' : '#E879F9' }}
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Header / Description transition area */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeChar}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="space-y-4"
              >
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-white/5 border border-white/10 uppercase tracking-wider text-slate-300">
                  <Sparkles className="w-3 h-3" />
                  {currentChar.tagline}
                </div>
                
                <h2 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
                  Conoce a <span className={`font-serif italic font-normal transition-colors ${currentChar.themeColor}`}>{currentChar.name}</span>
                </h2>
                
                <p className="text-slate-300 font-sans text-sm md:text-base leading-relaxed font-normal">
                  {currentChar.description}
                </p>
                
                <div className="h-[1px] w-full bg-gradient-to-r from-luk-purple-light/20 to-transparent my-6" />

                {/* Qualities Title */}
                <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-luk-green mb-4 block">
                  🚀 Superpoderes y Herramientas en Mundo Kairós:
                </h3>

                {/* Checklist details of active character */}
                <div className="space-y-4 pt-1">
                  {currentChar.bulletPoints.map((text, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.08 }}
                      className="flex items-start gap-4"
                    >
                      {/* Distinctive custom-colored check circles matching active character */}
                      <motion.div 
                        className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 border border-luk-purple"
                        animate={{ backgroundColor: activeChar === 'hijo' ? '#00F299' : activeChar === 'hija' ? '#FF6B4A' : activeChar === 'papa' ? '#38BDF8' : '#E879F9' }}
                        transition={{ duration: 0.4 }}
                      >
                        <Check className="w-3.5 h-3.5 text-luk-purple font-black" />
                      </motion.div>
                      <p className="font-sans text-slate-200 text-sm md:text-base leading-relaxed font-medium">
                        {text}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>

    </section>
  );
}

