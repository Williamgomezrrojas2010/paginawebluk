/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Coins, Calendar, Target, Award, Sparkles } from 'lucide-react';

interface Landmark {
  value: number;
  label: string;
  emoji: string;
}

const LANDMARKS: Landmark[] = [
  { value: 15, label: 'Helado gigante con aderezos', emoji: '🍦' },
  { value: 35, label: 'Set de bloques creativos', emoji: '🧸' },
  { value: 60, label: 'Videojuego favorito', emoji: '🎮' },
  { value: 100, label: 'Patineta aerodinámica', emoji: '🛹' },
  { value: 200, label: 'Bicicleta de paseo de carreras', emoji: '🚲' },
  { value: 400, label: 'Consola de videojuegos familiar', emoji: '📺' }
];

export default function FinanceCalculator() {
  const [weeklySaving, setWeeklySaving] = useState(5); // Dollars per week
  const [weeksCount, setWeeksCount] = useState(26); // Default 6 months (26 weeks)

  // Calculations
  const baseSavings = weeklySaving * weeksCount;
  // Let's assume Luky gives a 10% cash bonus or hypothetical interest reward to encourage savings!
  const lukyBonus = Math.round(baseSavings * 0.12);
  const totalBalance = baseSavings + lukyBonus;

  // Find what products they can buy with this budget
  const eligibleLandmarks = LANDMARKS.filter(landmark => totalBalance >= landmark.value);
  const nextUpLandmark = LANDMARKS.find(landmark => totalBalance < landmark.value);

  return (
    <section id="prosperidad" className="py-20 px-4 md:px-8 bg-luk-purple-bg text-white relative overflow-hidden">
      {/* Dynamic background shapes */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[60%] bg-luk-purple-light/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-25%] right-[-10%] w-[60%] h-[70%] bg-luk-green/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section title & description */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-luk-green font-mono text-xs font-bold tracking-widest uppercase bg-luk-green/10 px-3.5 py-1.5 rounded-full border border-luk-green/20">
            📊 El Súper Poder del Tiempo
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-4 tracking-tight">
            Calculadora de <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-luk-green font-black">Prosperidad Infantil</span>
          </h2>
          <p className="mt-4 text-slate-300 text-sm md:text-base leading-relaxed">
            Mueve las barras deslizadoras para ver cómo sumitas pequeñas se vuelven ENORMES ahorros con el tiempo. ¡Además, te enseñaremos cómo premia LUK tu constancia!
          </p>
        </div>

        {/* Calculator workspace layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Sliders Interface (Left side) */}
          <div className="lg:col-span-6 bg-luk-purple/20 border-2 border-luk-purple-light/40 backdrop-blur-md p-8 rounded-3xl flex flex-col justify-between space-y-8">
            
            <div className="space-y-8">
              {/* Slider 1: Weekly saving */}
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm md:text-base font-semibold">
                  <span className="flex items-center gap-2">
                    <Coins className="w-5 h-5 text-luk-green shrink-0" />
                    ¿Cuánto puedes guardar por semana?
                  </span>
                  <span className="text-2xl font-black font-mono text-luk-green">${weeklySaving}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="50"
                  step="1"
                  value={weeklySaving}
                  onChange={(e) => setWeeklySaving(Number(e.target.value))}
                  className="w-full h-2.5 bg-luk-purple-dark rounded-lg appearance-none cursor-pointer accent-luk-green"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-400 font-medium">
                  <span>$1 (Moneditas)</span>
                  <span>$10 (Mesada chica)</span>
                  <span>$25 (Cumpleaños)</span>
                  <span>$50 max</span>
                </div>
              </div>

              {/* Slider 2: Duration in weeks */}
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm md:text-base font-semibold">
                  <span className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-luk-green shrink-0" />
                    ¿Durante cuánto tiempo ahorrarás?
                  </span>
                  <span className="text-2xl font-black font-mono text-luk-green">
                    {weeksCount} {weeksCount === 52 ? 'año' : weeksCount === 104 ? 'años' : 'semanas'}
                  </span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="104"
                  step="2"
                  value={weeksCount}
                  onChange={(e) => setWeeksCount(Number(e.target.value))}
                  className="w-full h-2.5 bg-luk-purple-dark rounded-lg appearance-none cursor-pointer accent-luk-green"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-400 font-medium">
                  <span>4 semanas (1 mes)</span>
                  <span>26 semanas (6 meses)</span>
                  <span>52 semanas (1 año)</span>
                  <span>104 sem (2 años)</span>
                </div>
              </div>
            </div>

            {/* Explanatory concept bubble */}
            <div className="bg-luk-purple-bg/60 border border-luk-purple-light/20 p-4 rounded-2xl flex items-start gap-3">
              <span className="text-2xl leading-none">💡</span>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-luk-green uppercase font-mono tracking-wider">Concepto de Prosperidad</h4>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  "Prosperidad" significa cultivar constancia. Ahorrar poco pero de forma continua asegura la libertad de comprar lo que necesitas sin depender de préstamos. ¡LUK te enseña la magia de este hábito!
                </p>
              </div>
            </div>

          </div>

          {/* Projection display results (Right side) */}
          <div className="lg:col-span-6 bg-white/5 border border-white/10 backdrop-blur-sm p-8 rounded-3xl flex flex-col justify-between">
            
            <div className="text-center md:text-left mb-8">
              <span className="text-xs font-mono font-bold text-slate-400">RESULTADO DE TU DISCIPLINA</span>
              
              <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                {/* Regular calculation */}
                <div className="p-4 bg-luk-purple-bg/50 border border-white/5 rounded-2xl text-center">
                  <span className="text-[10px] uppercase font-mono text-slate-400 font-semibold block">Ahorro Base</span>
                  <span className="font-mono text-xl font-bold text-slate-300 block mt-1">${baseSavings}</span>
                  <span className="text-[9px] text-slate-500 block">Tu esfuerzo directo</span>
                </div>
                
                {/* Piggy Bank Bonus */}
                <div className="p-4 bg-luk-purple-dark border border-luk-green/20 rounded-2xl text-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-luk-green text-luk-purple text-[8px] font-mono px-1 py-0.5 rounded-bl font-black">
                    +12%
                  </div>
                  <span className="text-[10px] uppercase font-mono text-luk-green font-semibold block">Bono LUK</span>
                  <span className="font-mono text-xl font-bold text-luk-green block mt-1">+${lukyBonus}</span>
                  <span className="text-[9px] text-slate-400 block">Premio educativo</span>
                </div>

                {/* Total grand summation */}
                <div className="p-4 bg-luk-green text-luk-purple rounded-2xl text-center md:col-span-1">
                  <span className="text-[10px] uppercase font-mono font-black block">Total Acumulado</span>
                  <span className="font-mono text-2xl font-black block mt-0.5">${totalBalance}</span>
                  <span className="text-[9px] font-bold block">¡Dinero listo!</span>
                </div>
              </div>
            </div>

            {/* Reward Achievements visualization */}
            <div className="bg-luk-purple-bg/40 border border-white/5 p-5 rounded-2xl">
              <span className="text-xs font-mono font-bold text-slate-400 block mb-3.5 flex items-center gap-1.5">
                <Target className="w-4 h-4 text-luk-green" /> 
                ¿Qué puedes comprar con tu tesoro?
              </span>

              {eligibleLandmarks.length === 0 ? (
                <div className="text-slate-400 text-xs italic py-2">
                  ¡Sigue ahorrando un poco más para ver las metas que puedes desbloquear!
                </div>
              ) : (
                <div className="flex flex-wrap gap-2.5">
                  {eligibleLandmarks.map((landmark) => (
                    <motion.div
                      key={landmark.label}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="bg-white/10 hover:bg-white/15 border border-white/5 px-3 py-1.5 rounded-xl text-xs flex items-center gap-2 hover:border-luk-green/30 transition-colors"
                    >
                      <span className="text-sm">{landmark.emoji}</span>
                      <span className="font-bold text-slate-100">{landmark.label}</span>
                      <span className="font-mono text-luk-green font-black select-none text-[10px] border-l border-white/10 pl-1.5">${landmark.value}</span>
                    </motion.div>
                  ))}
                </div>
              )}

              {nextUpLandmark && (
                <div className="mt-4 pt-4 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-2">
                  <span className="flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-luk-amber" />
                    Siguiente gran meta: <strong> {nextUpLandmark.emoji} {nextUpLandmark.label} (${nextUpLandmark.value})</strong>
                  </span>
                  <span>
                    Falta ahorrar: <strong className="font-mono text-luk-green">${nextUpLandmark.value - totalBalance}</strong>
                  </span>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
