/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Plus, Wallet, ShieldCheck, Heart, User, Award, 
  ArrowUpRight, ArrowDownRight, Lightbulb, Loader2, HelpCircle, 
  Menu, Settings, Calendar, Smartphone, MessageSquare, Trash2,
  UtensilsCrossed, Baby, Beer, Coffee, GraduationCap, Receipt, 
  Trophy, Footprints, Wrench, Users, Bus, Plane, DollarSign, Gift, Landmark, Camera, AlertCircle
} from 'lucide-react';
import { FamilyProfileRole } from '../types';

interface ExpenseItem {
  category: string;
  amount: number;
  date: string;
  icon: any;
  color: string;
  textColor: string;
}

interface IncomeItem {
  category: string;
  amount: number;
  date: string;
  icon: any;
  color: string;
  comment?: string;
}

interface ExpenseControlProps {
  activeProfile: FamilyProfileRole;
  setActiveProfile: (profile: FamilyProfileRole) => void;
  parentSelectedChild: 'hijo' | 'hija';
}

export default function ExpenseControl({
  activeProfile,
  setActiveProfile,
  parentSelectedChild
}: ExpenseControlProps) {
  const [activeView, setActiveView] = useState<'dashboard' | 'gastos' | 'ingresos' | 'monitoreo'>('dashboard');
  const [timeRange, setTimeRange] = useState<'dia' | 'semana' | 'mes' | 'año'>('mes');
  const [speech, setSpeech] = useState('Haz clic en una categoría para analizarla.');
  
  // Parent Data
  const [parentBalance, setParentBalance] = useState(339934344);
  const [parentTotalIncome, setParentTotalIncome] = useState(343434344);
  const [parentTotalExpenses, setParentTotalExpenses] = useState(3500000);
  const [parentExpenses, setParentExpenses] = useState<ExpenseItem[]>([
    { category: 'Bebe', amount: 1015000, date: '2026-05-27', icon: Baby, color: 'bg-sky-500', textColor: 'text-sky-500' },
    { category: 'Trasporte', amount: 1015000, date: '2026-05-27', icon: Bus, color: 'bg-blue-500', textColor: 'text-blue-500' },
    { category: 'Viajes', amount: 1015000, date: '2026-05-27', icon: Plane, color: 'bg-orange-500', textColor: 'text-orange-500' },
    { category: 'Bebidas', amount: 455000, date: '2026-05-27', icon: Beer, color: 'bg-amber-500', textColor: 'text-amber-500' },
  ]);
  const [parentIncomes, setParentIncomes] = useState<IncomeItem[]>([
    { category: 'Salario', amount: 343434344, date: '2026-05-27', icon: DollarSign, color: 'bg-emerald-500' }
  ]);

  // Hijo Data (Child scale)
  const [hijoBalance, setHijoBalance] = useState(45);
  const [hijoTotalIncome, setHijoTotalIncome] = useState(65);
  const [hijoTotalExpenses, setHijoTotalExpenses] = useState(20);
  const [hijoExpenses, setHijoExpenses] = useState<ExpenseItem[]>([
    { category: 'Facturas', amount: 15, date: '2026-05-27', icon: Receipt, color: 'bg-cyan-500', textColor: 'text-cyan-500' }, 
    { category: 'Alimentacion', amount: 5, date: '2026-05-26', icon: UtensilsCrossed, color: 'bg-red-500', textColor: 'text-red-500' }, 
  ]);
  const [hijoIncomes, setHijoIncomes] = useState<IncomeItem[]>([
    { category: 'Regalo', amount: 20, date: '2026-05-24', icon: Gift, color: 'bg-amber-500' },
    { category: 'Salario', amount: 45, date: '2026-05-25', icon: DollarSign, color: 'bg-emerald-500' }, 
  ]);

  // Hija Data (Child scale)
  const [hijaBalance, setHijaBalance] = useState(35);
  const [hijaTotalIncome, setHijaTotalIncome] = useState(50);
  const [hijaTotalExpenses, setHijaTotalExpenses] = useState(15);
  const [hijaExpenses, setHijaExpenses] = useState<ExpenseItem[]>([
    { category: 'Educacion', amount: 15, date: '2026-05-27', icon: GraduationCap, color: 'bg-purple-500', textColor: 'text-purple-500' }, 
  ]);
  const [hijaIncomes, setHijaIncomes] = useState<IncomeItem[]>([
    { category: 'Regalo', amount: 15, date: '2026-05-24', icon: Gift, color: 'bg-amber-500' },
    { category: 'Salario', amount: 35, date: '2026-05-25', icon: DollarSign, color: 'bg-emerald-500' }, 
  ]);

  const currentViewProfile = (activeProfile === 'papa' || activeProfile === 'mama') ? 'parent' : (activeProfile === 'hija' ? 'hija' : 'hijo');

  const walletBalance = currentViewProfile === 'parent' ? parentBalance : (currentViewProfile === 'hija' ? hijaBalance : hijoBalance);
  const totalIncome = currentViewProfile === 'parent' ? parentTotalIncome : (currentViewProfile === 'hija' ? hijaTotalIncome : hijoTotalIncome);
  const totalExpenses = currentViewProfile === 'parent' ? parentTotalExpenses : (currentViewProfile === 'hija' ? hijaTotalExpenses : hijoTotalExpenses);
  const expenses = currentViewProfile === 'parent' ? parentExpenses : (currentViewProfile === 'hija' ? hijaExpenses : hijoExpenses);
  const incomes = currentViewProfile === 'parent' ? parentIncomes : (currentViewProfile === 'hija' ? hijaIncomes : hijoIncomes);

  // Setters
  const setWalletBalance = (val: number | ((prev: number) => number)) => {
    if (currentViewProfile === 'parent') setParentBalance(val);
    else if (currentViewProfile === 'hija') setHijaBalance(val);
    else setHijoBalance(val);
  };
  const setTotalIncome = (val: number | ((prev: number) => number)) => {
    if (currentViewProfile === 'parent') setParentTotalIncome(val);
    else if (currentViewProfile === 'hija') setHijaTotalIncome(val);
    else setHijoTotalIncome(val);
  };
  const setTotalExpenses = (val: number | ((prev: number) => number)) => {
    if (currentViewProfile === 'parent') setParentTotalExpenses(val);
    else if (currentViewProfile === 'hija') setHijaTotalExpenses(val);
    else setHijoTotalExpenses(val);
  };
  const setExpenses = (val: ExpenseItem[] | ((prev: ExpenseItem[]) => ExpenseItem[])) => {
    if (currentViewProfile === 'parent') setParentExpenses(val);
    else if (currentViewProfile === 'hija') setHijaExpenses(val);
    else setHijoExpenses(val);
  };
  const setIncomes = (val: IncomeItem[] | ((prev: IncomeItem[]) => IncomeItem[])) => {
    if (currentViewProfile === 'parent') setParentIncomes(val);
    else if (currentViewProfile === 'hija') setHijaIncomes(val);
    else setHijoIncomes(val);
  };

  const MOBILE_THEMES = {
    hijo: {
      phoneBorder: 'border-luk-purple ring-luk-purple-light/20',
      headerBg: 'bg-luk-purple text-white',
      monthBg: 'bg-luk-green text-luk-purple border-emerald-300/30',
      balanceBtn: 'bg-luk-green border-emerald-300 text-luk-purple shadow-[0_10px_25px_rgba(0,251,163,0.32)]',
      plusBtn: 'bg-luk-green text-luk-purple shadow-[0_8px_20px_rgba(0,251,163,0.35)]',
      minusBtn: 'bg-rose-500 text-white shadow-[0_8px_20px_rgba(244,63,94,0.35)]',
      speechBg: 'bg-[#E8FFF5] border-emerald-200 text-emerald-800',
      textAccent: 'text-luk-purple',
      addBtn: 'bg-[#00FBA3] hover:bg-[#00D288] text-luk-purple shadow-[0_8px_20px_rgba(0,251,163,0.3)]',
      inputHeader: 'bg-[#4C2CA9]',
      accentRing: 'border-luk-purple bg-luk-purple/5 ring-luk-purple/20'
    },
    hija: {
      phoneBorder: 'border-rose-500 ring-rose-300/20',
      headerBg: 'bg-rose-500 text-white',
      monthBg: 'bg-gradient-to-r from-rose-500 to-rose-600 text-white border-rose-300/30',
      balanceBtn: 'bg-rose-500 border-rose-450 text-white shadow-[0_10px_25px_rgba(244,63,94,0.32)]',
      plusBtn: 'bg-rose-500 text-white shadow-[0_8px_20px_rgba(244,63,94,0.35)]',
      minusBtn: 'bg-amber-400 text-slate-900 shadow-[0_8px_20px_rgba(245,158,11,0.35)]',
      speechBg: 'bg-rose-50 border-rose-200 text-rose-800',
      textAccent: 'text-rose-600',
      addBtn: 'bg-rose-500 hover:bg-rose-600 text-white shadow-[0_8px_20px_rgba(244,63,94,0.3)]',
      inputHeader: 'bg-rose-600',
      accentRing: 'border-rose-500 bg-rose-50 ring-rose-300/20'
    },
    papa: {
      phoneBorder: 'border-slate-800 ring-slate-700/20',
      headerBg: 'bg-slate-900 text-slate-100',
      monthBg: 'bg-slate-800 text-amber-400 border-slate-700/30',
      balanceBtn: 'bg-amber-400 border-amber-300 text-slate-950 shadow-[0_10px_25px_rgba(245,158,11,0.32)]',
      plusBtn: 'bg-amber-400 text-slate-950 shadow-[0_8px_20px_rgba(245,158,11,0.35)]',
      minusBtn: 'bg-rose-500 text-white shadow-[0_8px_20px_rgba(244,63,94,0.35)]',
      speechBg: 'bg-slate-800 border-slate-750 text-amber-400',
      textAccent: 'text-amber-400',
      addBtn: 'bg-amber-400 hover:bg-amber-500 text-slate-950 shadow-[0_8px_20px_rgba(245,158,11,0.3)]',
      inputHeader: 'bg-slate-800',
      accentRing: 'border-amber-400 bg-amber-400/5 ring-amber-400/20'
    },
    mama: {
      phoneBorder: 'border-violet-900 ring-violet-800/20',
      headerBg: 'bg-violet-950 text-violet-100',
      monthBg: 'bg-violet-900 text-pink-400 border-violet-850/30',
      balanceBtn: 'bg-pink-500 border-pink-400 text-white shadow-[0_10px_25px_rgba(236,72,153,0.32)]',
      plusBtn: 'bg-pink-500 text-white shadow-[0_8px_20px_rgba(236,72,153,0.35)]',
      minusBtn: 'bg-indigo-400 text-white shadow-[0_8px_20px_rgba(99,102,241,0.35)]',
      speechBg: 'bg-violet-900 border-violet-800 text-pink-400',
      textAccent: 'text-pink-400',
      addBtn: 'bg-pink-500 hover:bg-pink-600 text-white shadow-[0_8px_20px_rgba(236,72,153,0.3)]',
      inputHeader: 'bg-violet-950',
      accentRing: 'border-pink-500 bg-pink-500/5 ring-pink-500/20'
    }
  };

  const mTheme = MOBILE_THEMES[activeProfile];

  // Custom categories setup
  const EXPENSE_CATEGORIES = [
    { name: 'Alimentacion', icon: UtensilsCrossed, color: 'bg-red-100 text-red-500 border-red-200' },
    { name: 'Bebe', icon: Baby, color: 'bg-sky-100 text-sky-500 border-sky-200' },
    { name: 'Bebidas', icon: Beer, color: 'bg-amber-100 text-amber-500 border-amber-200' },
    { name: 'Cafe', icon: Coffee, color: 'bg-yellow-800/10 text-yellow-800 border-yellow-800/20' },
    { name: 'Educacion', icon: GraduationCap, color: 'bg-purple-100 text-purple-500 border-purple-200' },
    { name: 'Facturas', icon: Receipt, color: 'bg-cyan-100 text-cyan-500 border-cyan-200' },
    { name: 'Fiesta', icon: Trophy, color: 'bg-rose-100 text-rose-500 border-rose-200' },
    { name: 'Mascotas', icon: Footprints, color: 'bg-emerald-100 text-emerald-500 border-emerald-200' },
    { name: 'Mecanico', icon: Wrench, color: 'bg-slate-100 text-slate-500 border-slate-200' },
    { name: 'Padres', icon: Users, color: 'bg-indigo-100 text-indigo-500 border-indigo-200' },
    { name: 'Trasporte', icon: Bus, color: 'bg-blue-100 text-blue-500 border-blue-200' },
    { name: 'Viajes', icon: Plane, color: 'bg-orange-100 text-orange-500 border-orange-200' },
  ];

  const INCOME_CATEGORIES = [
    { name: 'Salario', icon: DollarSign, color: 'bg-emerald-100 text-emerald-600 border-emerald-200' },
    { name: 'Regalo', icon: Gift, color: 'bg-amber-100 text-amber-500 border-amber-200' },
    { name: 'Cuenta Ahorros', icon: Landmark, color: 'bg-cyan-100 text-cyan-600 border-cyan-200' },
  ];



  // Form selections
  const [selectedExpenseCategory, setSelectedExpenseCategory] = useState('Alimentacion');
  const [selectedIncomeCategory, setSelectedIncomeCategory] = useState('Salario');
  const [expenseAmount, setExpenseAmount] = useState<number>(0);
  const [incomeAmount, setIncomeAmount] = useState<number>(0);
  const [selectedDate, setSelectedDate] = useState<'hoy' | 'ayer' | 'anteayer'>('hoy');
  const [autoMonthlyIncome, setAutoMonthlyIncome] = useState(false);
  const [incomeComment, setIncomeComment] = useState('');
  const [mockPhotoUploaded, setMockPhotoUploaded] = useState(false);

  // Monitoring States matching Image 3 & 4
  const [appMonitoringActive, setAppMonitoringActive] = useState(true);
  const [monitoredApps, setMonitoredApps] = useState<string[]>(['Bancolombia', 'Nequi']);
  const [newAppName, setNewAppName] = useState('');
  const [addAppOpen, setAddAppOpen] = useState(false);

  const [smsMonitoringActive, setSmsMonitoringActive] = useState(true);
  const [monitoredSms, setMonitoredSms] = useState<string[]>(['Daviplata', 'COP 3001']);
  const [newSmsName, setNewSmsName] = useState('');
  const [addSmsOpen, setAddSmsOpen] = useState(false);

  // Soft tone sound synthesizer
  const playSound = (type: 'success' | 'coin' | 'delete') => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      if (type === 'coin') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
        osc.frequency.exponentialRampToValueAtTime(1174.66, ctx.currentTime + 0.1); // D6
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.35);
      } else if (type === 'success') {
        const playTone = (freq: number, start: number, duration: number) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
          gain.gain.setValueAtTime(0.15, ctx.currentTime + start);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + duration);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime + start);
          osc.stop(ctx.currentTime + start + duration);
        };
        playTone(659.25, 0, 0.2); // E5
        playTone(783.99, 0.1, 0.2); // G5
        playTone(987.77, 0.2, 0.3); // B5
      } else if (type === 'delete') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.25);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      }
    } catch (e) {
      // restricted AudioContext
    }
  };

  // Add Expense trigger
  const handleAddExpense = (e: FormEvent) => {
    e.preventDefault();
    if (expenseAmount <= 0) return;

    const matchedCat = EXPENSE_CATEGORIES.find(c => c.name === selectedExpenseCategory);
    const newExpense: ExpenseItem = {
      category: selectedExpenseCategory,
      amount: expenseAmount,
      date: selectedDate === 'hoy' ? '2026-05-27' : selectedDate === 'ayer' ? '2026-05-26' : '2026-05-25',
      icon: matchedCat ? matchedCat.icon : User,
      color: matchedCat ? matchedCat.color.split(' ')[0] : 'bg-red-500',
      textColor: matchedCat ? matchedCat.color.split(' ')[1] : 'text-red-500'
    };

    setExpenses([newExpense, ...expenses]);
    setTotalExpenses(prev => prev + expenseAmount);
    setWalletBalance(prev => prev - expenseAmount);
    playSound('coin');
    
    // reset form
    setExpenseAmount(0);
    setActiveView('dashboard');
  };

  // Add Income trigger
  const handleAddIncome = (e: FormEvent) => {
    e.preventDefault();
    if (incomeAmount <= 0) return;

    const matchedCat = INCOME_CATEGORIES.find(c => c.name === selectedIncomeCategory);
    const newIncome: IncomeItem = {
      category: selectedIncomeCategory,
      amount: incomeAmount,
      date: selectedDate === 'hoy' ? '2026-05-27' : selectedDate === 'ayer' ? '2026-05-26' : '2026-05-25',
      icon: matchedCat ? matchedCat.icon : User,
      color: matchedCat ? matchedCat.color.split(' ')[0] : 'bg-emerald-500',
      comment: incomeComment
    };

    setIncomes([newIncome, ...incomes]);
    setTotalIncome(prev => prev + incomeAmount);
    setWalletBalance(prev => prev + incomeAmount);
    playSound('success');

    // reset form
    setIncomeAmount(0);
    setIncomeComment('');
    setMockPhotoUploaded(false);
    setActiveView('dashboard');
  };

  // Format currency helpers
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('es-CO', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(val);
  };

  // Circle mapping math helper to draw radial menu around the donut chart (Image 5)
  const getRadialPosition = (index: number, total = 12, radius = 135) => {
    // Offset by -90deg so it starts strictly from top center (12 o'clock)
    const angle = (index * 360 / total - 90) * Math.PI / 180;
    return {
      left: `calc(50% + ${radius * Math.cos(angle)}px - 22px)`, // 22px is half of w-11 (44px)
      top: `calc(50% + ${radius * Math.sin(angle)}px - 22px)`
    };
  };

  // Calculate percentage of category expenses for donut segments
  const totalExp = expenses.reduce((acc, curr) => acc + curr.amount, 0) || 1;
  const categorySummaryMap = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {} as Record<string, number>);

  // Determine active segments for chart drawing
  let cumulativePercent = 0;
  const donutSegments = Object.entries(categorySummaryMap).map(([catName, amt]) => {
    const pct = ((amt as number) / totalExp) * 100;
    const startPct = cumulativePercent;
    cumulativePercent += pct;
    
    // Choose beautiful color for SVG chart stroke
    let color = '#3B82F6'; // Default blue
    if (catName === 'Bebe') color = '#38BDF8';
    if (catName === 'Trasporte') color = '#2563EB';
    if (catName === 'Viajes') color = '#F97316';
    if (catName === 'Bebidas') color = '#F59E0B';
    if (catName === 'Alimentacion') color = '#EF4444';
    if (catName === 'Cafe') color = '#854D0E';
    
    return { category: catName, pct, startPct, color };
  });

  return (
    <section id="control-de-gastos" className="py-20 px-4 md:px-8 bg-slate-50 border-t border-slate-200 relative overflow-hidden text-center">
      <div className="max-w-7xl mx-auto">

        {/* Section decorative tag */}
        <div className="flex justify-center mb-4">
          <span className="bg-luk-purple/10 text-luk-purple text-xs font-bold font-mono tracking-wider px-3.5 py-1.5 rounded-full uppercase flex items-center gap-1.5 border border-luk-purple/15">
            <Sparkles className="w-3.5 h-3.5 text-luk-green animate-pulse" /> 
            NUEVO: Control de Gastos y Monitoreo LUK
          </span>
        </div>

        {/* Section Titles */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-luk-purple tracking-tight leading-tight">
            Control Inteligente de <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-luk-purple-light to-luk-green">Mesada, Gastos e Ingresos</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base md:text-lg">
            ¡Descubre la potente billetera virtual de LUK! Simula el registro diario de tus ingresos y gastos familiares, y explora la innovadora detección automática de movimientos bancarios mediante notificaciones de apps y mensajes SMS en tiempo real.
          </p>
        </div>

        {/* Main Grid Framework Split (Desktop presentation) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT SIDE: Explanatory Marketing Section (Single Card with Dual Tabs) */}
          <div className="lg:col-span-5 flex flex-col gap-6 text-left order-2 lg:order-1">
            
            {/* Premium Tab Switcher Container */}
            <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200 shadow-sm relative z-30">
              <button
                type="button"
                onClick={() => {
                  setActiveProfile(parentSelectedChild);
                  playSound('coin');
                  setSpeech('¡Has seleccionado el perfil de Hijos! Registra tus gastos y aprende el control de tu mesada.');
                }}
                className={`flex-1 py-3 text-xs font-black rounded-xl transition-all uppercase relative flex items-center justify-center gap-2 cursor-pointer z-10 ${
                  currentViewProfile !== 'parent' ? 'text-luk-purple font-extrabold' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {currentViewProfile !== 'parent' && (
                  <motion.div
                    layoutId="expenseControlTabPill"
                    className="absolute inset-0 bg-luk-green rounded-xl -z-10 shadow-sm border border-emerald-300"
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  />
                )}
                <span>Hijos 👦👧</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveProfile('papa');
                  playSound('success');
                  setSpeech('¡Has seleccionado el perfil de Padres! Lleva el control de tu presupuesto de forma automática.');
                }}
                className={`flex-1 py-3 text-xs font-black rounded-xl transition-all uppercase relative flex items-center justify-center gap-2 cursor-pointer z-10 ${
                  currentViewProfile === 'parent' ? 'text-luk-green font-extrabold' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {currentViewProfile === 'parent' && (
                  <motion.div
                    layoutId="expenseControlTabPill"
                    className="absolute inset-0 bg-luk-purple rounded-xl -z-10 shadow-sm border border-luk-purple-light/20"
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  />
                )}
                <span>Padres 👨‍👩‍👧‍👦</span>
              </button>
            </div>

            {/* The Unified Selectable Content Card */}
            <motion.div
              layout
              className={`relative p-6 md:p-8 rounded-3xl transition-all duration-500 border-2 bg-white shadow-xl ${
                currentViewProfile === 'parent'
                  ? 'border-luk-purple shadow-[0_20px_45px_rgba(76,44,169,0.07)]'
                  : 'border-luk-green shadow-[0_20px_45px_rgba(0,251,163,0.07)]'
              }`}
            >
              {/* Dynamic Tag indicator top right */}
              <span className={`absolute top-5 right-6 text-[9px] font-black font-mono tracking-widest px-2.5 py-1 rounded-full uppercase leading-none shadow-sm border ${
                currentViewProfile === 'parent' 
                  ? 'bg-luk-purple text-luk-green border-luk-purple-light/20' 
                  : 'bg-luk-green text-luk-purple border-emerald-300'
              }`}>
                {currentViewProfile === 'parent' ? 'Padres 👨‍👩‍👧‍👦' : 'Hijos 👦👧'}
              </span>

              {/* AnimatePresence for content change animation */}
              <AnimatePresence mode="wait">
                {currentViewProfile !== 'parent' ? (
                  <motion.div
                    key="tab-hijos-content"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-luk-green/20 text-emerald-600 flex items-center justify-center shrink-0">
                          <Baby className="w-5.5 h-5.5" />
                        </div>
                        <div>
                          <h3 className="text-base font-black text-luk-purple">Para los Hijos (Luk y Ki)</h3>
                          <span className="text-[10px] text-slate-400 font-mono uppercase block font-bold leading-none">Presupuesto Práctico LUK</span>
                        </div>
                      </div>

                      <p className="text-slate-655 text-xs leading-relaxed">
                        ¡Aprender a controlar tus gastos e ingresos desde pequeño sienta las bases de un futuro próspero! Con LUK Billetera, los niños aprenden el control de su mesada y registran de manera fácil y divertida cada compra, adquiriendo el hábito de presupuestar desde temprana edad mientras ven su dona de porcentajes moverse en tiempo real.
                      </p>

                      {/* Benefits Bullet Points */}
                      <div className="space-y-3.5 pt-1">
                        <div className="flex items-start gap-2.5">
                          <div className="w-5 h-5 rounded-full bg-luk-green/10 text-luk-purple flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">✓</div>
                          <p className="text-xs leading-relaxed font-semibold text-slate-700">
                            <strong className="text-luk-purple-light">Registro de Gastos desde Pequeños:</strong> Clasifica cada compra o dulce con divertidos iconos temáticos, aprendiendo a tomar decisiones conscientes sobre tu dinero diario.
                          </p>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <div className="w-5 h-5 rounded-full bg-luk-green/10 text-luk-purple flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">✓</div>
                          <p className="text-xs leading-relaxed font-semibold text-slate-700">
                            <strong className="text-luk-purple-light">Control Autónomo de tu Mesada:</strong> Registra y aprende a distribuir el dinero que te dan tus papás de forma inteligente para que tu saldo rinda al máximo y alcances tus sueños.
                          </p>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <div className="w-5 h-5 rounded-full bg-luk-green/10 text-luk-purple flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">✓</div>
                          <p className="text-xs leading-relaxed font-semibold text-slate-700">
                            <strong className="text-luk-purple-light">Hábitos de Presupuesto Tempranos:</strong> Entiende de un vistazo en qué gastas más mediante gráficos de dona intuitivos, desarrollando una mentalidad organizada desde niño.
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="tab-padres-content"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-luk-purple/20 text-luk-purple-light flex items-center justify-center shrink-0">
                          <Users className="w-5.5 h-5.5" />
                        </div>
                        <div>
                          <h3 className="text-base font-black text-luk-purple">Para los Padres (Sr. y Sra. Kai)</h3>
                          <span className="text-[10px] text-slate-400 font-mono uppercase block font-bold leading-none">Herramientas de Supervisión LUK</span>
                        </div>
                      </div>

                      <p className="text-slate-600 text-xs leading-relaxed">
                        Llevar un control financiero saludable es más fácil cuando se hace en familia. LUK le brinda a los padres una herramienta sumamente potente y sencilla para el control de su presupuesto familiar, permitiéndoles organizar sus finanzas diarias y guiar a sus pequeños a través del ejemplo práctico.
                      </p>

                      {/* Benefits Bullet Points */}
                      <div className="space-y-3.5 pt-1">
                        <div className="flex items-start gap-2.5">
                          <div className="w-5 h-5 rounded-full bg-luk-green/10 text-luk-purple flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">✓</div>
                          <p className="text-xs leading-relaxed font-semibold text-slate-700">
                            <strong className="text-luk-purple-light">Control del Presupuesto Real:</strong> Lleva un registro claro de tus ingresos y gastos del hogar en tiempo real, categorizados al instante para entender adónde va tu dinero.
                          </p>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <div className="w-5 h-5 rounded-full bg-luk-green/10 text-luk-purple flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">✓</div>
                          <p className="text-xs leading-relaxed font-semibold text-slate-700">
                            <strong className="text-luk-purple-light">Carga de Gastos Automatizada:</strong> Conecta la lectura segura de notificaciones y mensajes SMS bancarios para que tus compras del día se registren automáticamente en tu presupuesto.
                          </p>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <div className="w-5 h-5 rounded-full bg-luk-green/10 text-luk-purple flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">✓</div>
                          <p className="text-xs leading-relaxed font-semibold text-slate-700">
                            <strong className="text-luk-purple-light">Educación Activa con el Ejemplo:</strong> Muestra a tus pequeños con orgullo cómo planificas y supervisas el presupuesto de casa, inculcando el valor de la organización.
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Alert Simulator instruction Box */}
              <div className="mt-6 bg-luk-green-light border border-luk-green/30 p-4 rounded-2xl flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-luk-purple shrink-0" />
                <p className="text-[11px] text-luk-purple font-mono font-bold leading-snug">
                  {currentViewProfile === 'parent'
                    ? 'PRUEBA EL SIMULADOR PARA PADRES: Usa los controles del móvil de la derecha para registrar tus gastos e ingresos del hogar, y experimenta cómo la detección por notificaciones o SMS actualiza tu gráfico de dona automáticamente en segundos.'
                    : 'PRUEBA EL SIMULADOR INFANTIL: Haz clic en los botones "+" o "-" de la pantalla del móvil de la derecha para registrar tus movimientos de mesada y ver la dona radial moverse en tiempo real.'}
                </p>
              </div>

            </motion.div>

          </div>

          {/* RIGHT SIDE: Interactive 3D Clay-render Styled Mobile Shell Simulator (matches Flutter Images) */}
          <div className="lg:col-span-7 flex justify-center order-1 lg:order-2">
            
            {/* Premium Mobile Phone Mockup Body Frame */}
            <div className={`w-full max-w-[390px] aspect-[9/19] bg-luk-purple-bg border-[8px] rounded-[48px] shadow-[0_30px_70px_rgba(40,16,109,0.22)] overflow-hidden flex flex-col justify-between relative ring-8 min-h-[660px] transition-all duration-500 ${mTheme.phoneBorder}`}>
              
              {/* Phone Notch/Camera */}
              <div className={`absolute top-2.5 left-1/2 -translate-x-1/2 w-28 h-5.5 rounded-full z-50 flex items-center justify-center border-b transition-colors duration-500 ${activeProfile === 'papa' ? 'bg-slate-900 border-slate-800' : activeProfile === 'mama' ? 'bg-violet-950 border-violet-900' : activeProfile === 'hija' ? 'bg-rose-600 border-rose-500' : 'bg-luk-purple border-luk-purple'}`}>
                <div className="w-3.5 h-3.5 rounded-full bg-black/60 border border-slate-700/50 absolute left-3" />
                <div className="w-9 h-1 rounded-full bg-slate-800 absolute right-6" />
              </div>

              {/* Main Content Area */}
              <div className="flex-1 bg-white text-slate-800 flex flex-col justify-between pt-10 select-none overflow-hidden relative">
                
                <AnimatePresence mode="wait">
                  
                  {/* VIEW 1: Main Dashboard Simulator (Image 5) */}
                  {activeView === 'dashboard' && (
                    <motion.div
                      key="dashboard-view"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex-1 flex flex-col justify-between h-full space-y-4"
                    >
                      
                      {/* Top Custom Header */}
                      <div className={`px-5 py-2 flex items-center justify-between border-b border-slate-100 shrink-0 mt-0.5 transition-colors duration-500 ${mTheme.textAccent}`}>
                        <button type="button" className="p-1 hover:bg-slate-100 rounded-lg"><Menu className={`w-5 h-5 transition-colors duration-500 ${mTheme.textAccent}`} /></button>
                        <h3 className={`text-sm font-black tracking-wide font-sans transition-colors duration-500 ${mTheme.textAccent}`}>Luk Billetera</h3>
                        <button type="button" className="p-1 hover:bg-slate-100 rounded-lg"><Settings className={`w-5 h-5 transition-colors duration-500 ${mTheme.textAccent}`} /></button>
                      </div>

                      {/* Filter range capsule selection */}
                      <div className="px-5 shrink-0">
                        <div className="flex bg-slate-100 p-1.5 rounded-full gap-1 border border-slate-200">
                          {(['dia', 'semana', 'mes', 'año'] as const).map(range => (
                            <button
                              key={range}
                              type="button"
                              onClick={() => { setTimeRange(range); playSound('coin'); }}
                              className={`flex-1 py-1 px-3 text-[10px] font-black rounded-full transition-all uppercase ${
                                timeRange === range
                                  ? 'bg-[#E8FFF5] text-emerald-800 border border-emerald-300 font-extrabold shadow-sm'
                                  : 'text-slate-500 hover:text-slate-700'
                              }`}
                            >
                              {range === 'dia' ? 'Día' : range === 'semana' ? 'Semana' : range === 'mes' ? 'Mes' : 'Año'}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Month horizontal title bar (mayo 2026) */}
                      <div className={`py-2 font-mono text-[10.5px] font-black tracking-widest uppercase flex items-center justify-center shrink-0 shadow-sm border-y transition-all duration-500 ${mTheme.monthBg}`}>
                        ⚡ mayo 2026 ⚡
                      </div>

                      {/* Central Interactive Radial Donut Chart Menu */}
                      <div className="flex-1 flex items-center justify-center relative min-h-[300px] shrink-0">
                        
                        {/* Radial Categories icons arranged in perfect 360-degree circle */}
                        {EXPENSE_CATEGORIES.map((cat, idx) => {
                          const hasData = expenses.find(e => e.category === cat.name);
                          const matchedItem = expenses.find(e => e.category === cat.name);
                          const isHighlighted = matchedItem ? true : false;
                          
                          // Calculate exact percentage
                          const itemPct = matchedItem ? Math.round((matchedItem.amount / totalExpenses) * 100) : 0;
                          
                          return (
                            <div
                              key={cat.name}
                              className="absolute z-20 flex flex-col items-center justify-center transition-all duration-300"
                              style={getRadialPosition(idx, 12, 115)}
                            >
                              <div
                                className={`w-11 h-11 rounded-full border-[1.5px] flex items-center justify-center shadow-md cursor-pointer transition-transform hover:scale-110 active:scale-95 ${
                                  isHighlighted 
                                    ? `${cat.color.split(' ')[0]} ${cat.color.split(' ')[1]} ring-3 ring-luk-purple/20 scale-105 border-luk-purple` 
                                    : 'bg-white border-slate-200 text-slate-400 hover:border-slate-300 hover:text-slate-600'
                                }`}
                                title={`${cat.name}: ${itemPct > 0 ? `${itemPct}%` : 'Sin registro'}`}
                                onClick={() => {
                                  if (itemPct > 0) {
                                    setSpeech(`¡Wow! Has gastado el ${itemPct}% de tu presupuesto en la categoría: ${cat.name}.`);
                                    playSound('coin');
                                  } else {
                                    setSpeech(`Aún no registras gastos en ${cat.name}. ¡Presiona "-" para añadir uno!`);
                                    playSound('coin');
                                  }
                                }}
                              >
                                <cat.icon className="w-5 h-5" />
                              </div>
                              {itemPct > 0 && (
                                <span className={`text-[8.5px] font-mono font-black mt-0.5 px-1 py-0.2 rounded-md ${
                                  cat.name === 'Bebe' ? 'bg-sky-100 text-sky-600 font-extrabold' :
                                  cat.name === 'Trasporte' ? 'bg-blue-100 text-blue-600 font-extrabold' :
                                  cat.name === 'Viajes' ? 'bg-orange-100 text-orange-600 font-extrabold' :
                                  'bg-amber-100 text-amber-600 font-extrabold'
                                } shadow-sm`}>
                                  {itemPct}%
                                </span>
                              )}
                            </div>
                          );
                        })}

                        {/* Central Donut Circle with numeric values */}
                        <div className="w-[155px] h-[155px] rounded-full bg-white border border-slate-200 flex flex-col items-center justify-center shadow-inner relative z-10 p-2 font-sans">
                          
                          {/* Radial Ring Circle SVG drawing the actual segments */}
                          <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 160 160">
                            {donutSegments.map((seg, i) => {
                              const r = 68;
                              const c = 2 * Math.PI * r;
                              const strokeDashArray = `${(seg.pct * c) / 100} ${c}`;
                              const strokeDashOffset = -((seg.startPct * c) / 100);
                              
                              return (
                                <circle
                                  key={seg.category}
                                  cx="80"
                                  cy="80"
                                  r={r}
                                  fill="transparent"
                                  stroke={seg.color}
                                  strokeWidth="11"
                                  strokeDasharray={strokeDashArray}
                                  strokeDashoffset={strokeDashOffset}
                                  strokeLinecap="round"
                                  className="transition-all duration-700"
                                />
                              );
                            })}
                          </svg>

                          {/* Central totals numbers */}
                          <span className="text-[12px] font-bold text-emerald-500 font-mono tracking-tight leading-none">
                            +{formatCurrency(totalIncome)} $
                          </span>
                          <span className="text-[12px] font-bold text-red-500 font-mono tracking-tight mt-1.5 leading-none">
                            -{formatCurrency(totalExpenses)} $
                          </span>
                        </div>

                      </div>

                      {/* Balance Green Bubble Box (with glowing shadow) */}
                      <div className="px-5 shrink-0 pb-1">
                        {speech && (
                          <div className={`mb-2 text-[10px] font-bold py-1.5 px-3 rounded-xl leading-snug shadow-sm transition-all duration-500 ${mTheme.speechBg}`}>
                            💬 {speech}
                          </div>
                        )}
                        <div className={`font-display font-extrabold text-sm py-3 px-6 rounded-full border-[1.5px] transition-all duration-500 flex items-center justify-center gap-1.5 hover:scale-103 ${mTheme.balanceBtn}`}>
                          <span>Saldo: </span>
                          <span className="text-base font-mono font-black">{formatCurrency(walletBalance)} $</span>
                        </div>
                      </div>

                      {/* Quick Expense/Income Buttons Controls */}
                      <div className="px-6 flex justify-center gap-6 shrink-0 relative z-30 pb-2">
                        {/* Minus button 🔴 */}
                        <button
                          type="button"
                          onClick={() => { setActiveView('gastos'); playSound('coin'); }}
                          className={`w-14 h-14 border-2 border-white rounded-full flex items-center justify-center text-2xl font-black cursor-pointer hover:scale-110 active:scale-95 transition-all ${mTheme.minusBtn}`}
                          title="Registrar un Gasto"
                        >
                          —
                        </button>
                        {/* Plus button 🟢 */}
                        <button
                          type="button"
                          onClick={() => { setActiveView('ingresos'); playSound('coin'); }}
                          className={`w-14 h-14 border-2 border-white rounded-full flex items-center justify-center text-2.5xl font-black cursor-pointer hover:scale-110 active:scale-95 transition-all ${mTheme.plusBtn}`}
                          title="Registrar un Ingreso"
                        >
                          +
                        </button>
                      </div>

                    </motion.div>
                  )}

                  {/* VIEW 2: Add Expense Input Panel (Image 1) */}
                  {activeView === 'gastos' && (
                    <motion.form
                      key="gastos-view"
                      initial={{ opacity: 0, x: 100 }}
                      animate={{ opacity: 0.99, x: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      onSubmit={handleAddExpense}
                      className="flex-1 flex flex-col justify-between h-full text-left"
                    >
                      {/* Purple Header */}
                      <div className={`px-4 py-3.5 flex items-center gap-3 text-white shrink-0 transition-colors duration-500 ${mTheme.inputHeader}`}>
                        <button
                          type="button"
                          onClick={() => { setActiveView('dashboard'); playSound('delete'); }}
                          className="p-1 text-white hover:bg-white/10 rounded-lg cursor-pointer"
                        >
                          ←
                        </button>
                        <h3 className="text-base font-black tracking-wide font-sans">Gastos</h3>
                      </div>

                      {/* Content Frame */}
                      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
                        
                        {/* Value Amount Input Recuadro */}
                        <div className="bg-[#1D1E61] p-4.5 rounded-2xl flex items-center justify-between text-white shadow-md border border-slate-700/50">
                          <span className="text-lg font-black font-mono text-emerald-400">$</span>
                          <input
                            type="number"
                            min="100"
                            max="5000000"
                            value={expenseAmount || ''}
                            onChange={(e) => setExpenseAmount(Number(e.target.value))}
                            placeholder="0"
                            className="bg-transparent text-right font-mono font-black text-xl w-full text-white placeholder-slate-400 focus:outline-none pr-3"
                            required
                          />
                          <span className="text-xs font-mono font-bold text-slate-300 mr-2">COP</span>
                          <span className="p-1 bg-white/10 rounded-md cursor-pointer hover:bg-white/20">
                            <span className="text-sm">🧮</span>
                          </span>
                        </div>

                        {/* Date selection row */}
                        <div className="flex items-center gap-2 overflow-x-auto py-1 text-[10.5px] font-bold">
                          <button
                            type="button"
                            className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center border border-slate-200 text-slate-500 shrink-0"
                          >
                            <Calendar className="w-4 h-4 text-luk-purple" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedDate('hoy')}
                            className={`px-3 py-2 rounded-xl border text-center transition-all ${
                              selectedDate === 'hoy'
                                ? 'bg-luk-purple text-white border-luk-purple shadow-sm'
                                : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-600'
                            }`}
                          >
                            27/05 <span className="block text-[8px] opacity-80 uppercase leading-none font-bold mt-0.5">Hoy</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedDate('ayer')}
                            className={`px-3 py-2 rounded-xl border text-center transition-all ${
                              selectedDate === 'ayer'
                                ? 'bg-luk-purple text-white border-luk-purple shadow-sm'
                                : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-600'
                            }`}
                          >
                            26/05 <span className="block text-[8px] opacity-80 uppercase leading-none font-bold mt-0.5">Ayer</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedDate('anteayer')}
                            className={`px-3 py-2 rounded-xl border text-center transition-all ${
                              selectedDate === 'anteayer'
                                ? 'bg-luk-purple text-white border-luk-purple shadow-sm'
                                : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-600'
                            }`}
                          >
                            25/05 <span className="block text-[8px] opacity-80 uppercase leading-none font-bold mt-0.5">Anteayer</span>
                          </button>
                        </div>

                        {/* Toggle switch Automatic */}
                        <div className="flex items-center justify-between border-y border-slate-100 py-3 text-xs">
                          <span className="font-bold text-slate-700">Ingreso Mensual Automatico</span>
                          <button
                            type="button"
                            onClick={() => setAutoMonthlyIncome(!autoMonthlyIncome)}
                            className={`w-11 h-6 rounded-full p-1 transition-all ${
                              autoMonthlyIncome ? 'bg-emerald-500' : 'bg-slate-200'
                            }`}
                          >
                            <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                              autoMonthlyIncome ? 'translate-x-5' : 'translate-x-0'
                            }`} />
                          </button>
                        </div>

                        {/* Categories selection grids */}
                        <div className="space-y-2">
                          <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md uppercase font-mono tracking-wide">Categorías</span>
                          <div className="grid grid-cols-4 gap-2.5">
                            {EXPENSE_CATEGORIES.map(cat => (
                              <button
                                key={cat.name}
                                type="button"
                                onClick={() => { setSelectedExpenseCategory(cat.name); playSound('coin'); }}
                                className={`p-2 rounded-xl border flex flex-col items-center justify-center text-center transition-all ${
                                  selectedExpenseCategory === cat.name
                                    ? `${mTheme.accentRing} border-2`
                                    : 'border-slate-150 bg-slate-50/50 hover:bg-white hover:border-slate-300 border'
                                }`}
                              >
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${cat.color}`}>
                                  <cat.icon className="w-4 h-4" />
                                </div>
                                <span className="text-[9px] font-bold text-slate-600 truncate max-w-full mt-1.5 leading-none">
                                  {cat.name.substring(0, 10)}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>

                      </div>

                      {/* Vibrant Green Capsule Add Button */}
                      <div className="px-5 py-3 shrink-0 bg-white border-t border-slate-100 flex justify-center">
                        <button
                          type="submit"
                          className={`w-full max-w-[280px] py-3 font-display font-extrabold text-sm rounded-full transition-all cursor-pointer hover:scale-103 active:scale-97 text-center uppercase tracking-wider ${mTheme.addBtn}`}
                        >
                          Añadir Gasto
                        </button>
                      </div>

                    </motion.form>
                  )}

                  {/* VIEW 3: Add Income Input Panel (Image 2) */}
                  {activeView === 'ingresos' && (
                    <motion.form
                      key="ingresos-view"
                      initial={{ opacity: 0, x: 100 }}
                      animate={{ opacity: 0.99, x: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      onSubmit={handleAddIncome}
                      className="flex-1 flex flex-col justify-between h-full text-left"
                    >
                      {/* Purple Header */}
                      <div className={`px-4 py-3.5 flex items-center gap-3 text-white shrink-0 transition-colors duration-500 ${mTheme.inputHeader}`}>
                        <button
                          type="button"
                          onClick={() => { setActiveView('dashboard'); playSound('delete'); }}
                          className="p-1 text-white hover:bg-white/10 rounded-lg cursor-pointer"
                        >
                          ←
                        </button>
                        <h3 className="text-base font-black tracking-wide font-sans">Ingresos</h3>
                      </div>

                      {/* Content Frame */}
                      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
                        
                        {/* Value Amount Input Recuadro */}
                        <div className="bg-[#1D1E61] p-4.5 rounded-2xl flex items-center justify-between text-white shadow-md border border-slate-700/50">
                          <span className="text-lg font-black font-mono text-emerald-400">$</span>
                          <input
                            type="number"
                            min="100"
                            max="50000000"
                            value={incomeAmount || ''}
                            onChange={(e) => setIncomeAmount(Number(e.target.value))}
                            placeholder="0"
                            className="bg-transparent text-right font-mono font-black text-xl w-full text-white placeholder-slate-400 focus:outline-none pr-3"
                            required
                          />
                          <span className="text-xs font-mono font-bold text-slate-300 mr-2">COP</span>
                          <span className="p-1 bg-white/10 rounded-md cursor-pointer hover:bg-white/20">
                            <span className="text-sm">🧮</span>
                          </span>
                        </div>

                        {/* Date selector */}
                        <div className="flex items-center gap-2 overflow-x-auto py-1 text-[10.5px] font-bold">
                          <button
                            type="button"
                            className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center border border-slate-200 text-slate-500 shrink-0"
                          >
                            <Calendar className="w-4 h-4 text-luk-purple" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedDate('hoy')}
                            className={`px-3 py-2 rounded-xl border text-center transition-all ${
                              selectedDate === 'hoy'
                                ? 'bg-luk-purple text-white border-luk-purple shadow-sm'
                                : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-600'
                            }`}
                          >
                            27/05 <span className="block text-[8px] opacity-80 uppercase leading-none font-bold mt-0.5">Hoy</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedDate('ayer')}
                            className={`px-3 py-2 rounded-xl border text-center transition-all ${
                              selectedDate === 'ayer'
                                ? 'bg-luk-purple text-white border-luk-purple shadow-sm'
                                : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-600'
                            }`}
                          >
                            26/05 <span className="block text-[8px] opacity-80 uppercase leading-none font-bold mt-0.5">Ayer</span>
                          </button>
                        </div>

                        {/* Automatic Toggle */}
                        <div className="flex items-center justify-between border-y border-slate-100 py-3 text-xs">
                          <span className="font-bold text-slate-700">Ingreso Mensual Automatico</span>
                          <button
                            type="button"
                            onClick={() => setAutoMonthlyIncome(!autoMonthlyIncome)}
                            className={`w-11 h-6 rounded-full p-1 transition-all ${
                              autoMonthlyIncome ? 'bg-emerald-500' : 'bg-slate-200'
                            }`}
                          >
                            <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                              autoMonthlyIncome ? 'translate-x-5' : 'translate-x-0'
                            }`} />
                          </button>
                        </div>

                        {/* Income Categories */}
                        <div className="space-y-2">
                          <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md uppercase font-mono tracking-wide">Categorías</span>
                          <div className="grid grid-cols-4 gap-2.5">
                            {INCOME_CATEGORIES.map(cat => (
                              <button
                                key={cat.name}
                                type="button"
                                onClick={() => { setSelectedIncomeCategory(cat.name); playSound('coin'); }}
                                className={`p-2 rounded-xl border flex flex-col items-center justify-center text-center transition-all ${
                                  selectedIncomeCategory === cat.name
                                    ? `${mTheme.accentRing} border-2`
                                    : 'border-slate-150 bg-slate-50/50 hover:bg-white hover:border-slate-300 border'
                                }`}
                              >
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${cat.color}`}>
                                  <cat.icon className="w-4 h-4" />
                                </div>
                                <span className="text-[9px] font-bold text-slate-600 truncate max-w-full mt-1.5 leading-none">
                                  {cat.name}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Foto subida Mockup */}
                        <div className="space-y-1.5">
                          <span className="text-[11px] font-bold text-slate-600">Foto</span>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => { setMockPhotoUploaded(!mockPhotoUploaded); playSound('coin'); }}
                              className={`w-12 h-12 rounded-xl border-2 border-dashed flex items-center justify-center text-lg cursor-pointer ${
                                mockPhotoUploaded ? 'bg-emerald-50 border-emerald-300 text-emerald-500' : 'bg-slate-50 border-slate-300 text-slate-400 hover:bg-slate-100'
                              }`}
                            >
                              {mockPhotoUploaded ? '✓' : <Camera className="w-5 h-5" />}
                            </button>
                            {mockPhotoUploaded && (
                              <div className="w-12 h-12 bg-emerald-100 border border-emerald-200 text-emerald-800 text-[10px] rounded-xl flex items-center justify-center text-center font-bold font-mono">
                                PNG
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Comentario area */}
                        <div className="space-y-1.5">
                          <span className="text-[11px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md font-mono">Comentario</span>
                          <input
                            type="text"
                            placeholder="Añadir comentario..."
                            value={incomeComment}
                            onChange={(e) => setIncomeComment(e.target.value)}
                            className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-semibold focus:outline-none focus:border-luk-purple"
                          />
                        </div>

                      </div>

                      {/* Vibrant Green Capsule Add Button */}
                      <div className="px-5 py-3 shrink-0 bg-white border-t border-slate-100 flex justify-center">
                        <button
                          type="submit"
                          className={`w-full max-w-[280px] py-3 font-display font-extrabold text-sm rounded-full transition-all cursor-pointer hover:scale-103 active:scale-97 text-center uppercase tracking-wider ${mTheme.addBtn}`}
                        >
                          Añadir Ingreso
                        </button>
                      </div>

                    </motion.form>
                  )}

                  {/* VIEW 4: Canales de Monitoreo (Image 3 & 4) */}
                  {activeView === 'monitoreo' && (
                    <motion.div
                      key="monitoreo-view"
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -50 }}
                      className="flex-1 flex flex-col justify-between h-full text-left"
                    >
                      {/* Purple Header */}
                      <div className={`px-4 py-3.5 flex items-center gap-3 text-white shrink-0 transition-colors duration-500 ${mTheme.inputHeader}`}>
                        <button
                          type="button"
                          onClick={() => { setActiveView('dashboard'); playSound('delete'); }}
                          className="p-1 text-white hover:bg-white/10 rounded-lg cursor-pointer"
                        >
                          ←
                        </button>
                        <h3 className="text-base font-black tracking-wide font-sans">Canales de Monitoreo</h3>
                      </div>

                      {/* Content Section scrollable */}
                      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5 text-xs">
                        
                        {/* App notification panel (Detectar desde Apps) */}
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Smartphone className={`w-5 h-5 transition-colors duration-500 ${mTheme.textAccent}`} />
                              <span className="font-bold text-slate-800">Monitoreo por Aplicaciones</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => { setAppMonitoringActive(!appMonitoringActive); playSound('coin'); }}
                              className={`w-11 h-6 rounded-full p-1 transition-all ${
                                appMonitoringActive ? 'bg-emerald-500' : 'bg-slate-200'
                              }`}
                            >
                              <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                                appMonitoringActive ? 'translate-x-5' : 'translate-x-0'
                              }`} />
                            </button>
                          </div>
                          
                          <p className="text-[10px] text-slate-400 font-semibold leading-relaxed -mt-2.5">
                            Detectar desde Apps: Monitorizar notificaciones bancarias.
                          </p>

                          {appMonitoringActive && (
                            <div className="space-y-2">
                              {monitoredApps.map(app => (
                                <div key={app} className={`px-3.5 py-2.5 rounded-xl border flex items-center justify-between transition-all duration-500 bg-slate-50 ${mTheme.phoneBorder.split(' ')[0]}`}>
                                  <div className="flex items-center gap-2">
                                    <span className={`transition-colors duration-500 ${mTheme.textAccent}`}>🔔</span>
                                    <span className="font-bold text-slate-800">{app}</span>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setMonitoredApps(prev => prev.filter(a => a !== app));
                                      playSound('delete');
                                    }}
                                    className="p-1 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-md cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              ))}

                              {addAppOpen ? (
                                <div className="flex gap-1.5 pt-1">
                                  <input
                                    type="text"
                                    placeholder="Nombre de la App (ej. Nequi)"
                                    value={newAppName}
                                    onChange={(e) => setNewAppName(e.target.value)}
                                    className="flex-1 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-[10.5px] font-semibold"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (!newAppName.trim()) return;
                                      setMonitoredApps([...monitoredApps, newAppName.trim()]);
                                      setNewAppName('');
                                      setAddAppOpen(false);
                                      playSound('success');
                                    }}
                                    className={`px-3 text-white rounded-lg font-bold text-xs cursor-pointer ${mTheme.addBtn}`}
                                  >
                                    Añadir
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setAddAppOpen(true)}
                                  className={`w-full py-2 border-2 border-dashed rounded-xl text-[10.5px] font-bold cursor-pointer flex items-center justify-center gap-1 transition-all duration-500 border-slate-300 ${mTheme.textAccent} hover:bg-slate-50`}
                                >
                                  + Añadir App para monitoreo
                                </button>
                              )}
                            </div>
                          )}
                        </div>

                        {/* SMS notification channels (Monitoreo por SMS) */}
                        <div className="space-y-3 pt-3 border-t border-slate-100">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <MessageSquare className={`w-5 h-5 transition-colors duration-500 ${mTheme.textAccent}`} />
                              <span className="font-bold text-slate-800">Monitoreo por Mensajes (SMS)</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => { setSmsMonitoringActive(!smsMonitoringActive); playSound('coin'); }}
                              className={`w-11 h-6 rounded-full p-1 transition-all ${
                                smsMonitoringActive ? 'bg-emerald-500' : 'bg-slate-200'
                              }`}
                            >
                              <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                                smsMonitoringActive ? 'translate-x-5' : 'translate-x-0'
                              }`} />
                            </button>
                          </div>

                          <p className="text-[10px] text-slate-400 font-semibold leading-relaxed -mt-2.5">
                            Detectar desde SMS: Monitorizar mensajes de bancos.
                          </p>

                          {smsMonitoringActive && (
                            <div className="space-y-2">
                              {monitoredSms.map(sms => (
                                <div key={sms} className={`px-3.5 py-2.5 rounded-xl border flex items-center justify-between transition-all duration-500 bg-slate-50 ${mTheme.phoneBorder.split(' ')[0]}`}>
                                  <div className="flex items-center gap-2">
                                    <span className={`transition-colors duration-500 ${mTheme.textAccent}`}>💬</span>
                                    <span className="font-bold text-slate-800">{sms}</span>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setMonitoredSms(prev => prev.filter(s => s !== sms));
                                      playSound('delete');
                                    }}
                                    className="p-1 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-md cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              ))}

                              {addSmsOpen ? (
                                <div className="flex gap-1.5 pt-1">
                                  <input
                                    type="text"
                                    placeholder="Nombre o Remitente SMS"
                                    value={newSmsName}
                                    onChange={(e) => setNewSmsName(e.target.value)}
                                    className="flex-1 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-[10.5px] font-semibold"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (!newSmsName.trim()) return;
                                      setMonitoredSms([...monitoredSms, newSmsName.trim()]);
                                      setNewSmsName('');
                                      setAddSmsOpen(false);
                                      playSound('success');
                                    }}
                                    className={`px-3 text-white rounded-lg font-bold text-xs cursor-pointer ${mTheme.addBtn}`}
                                  >
                                    Añadir
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setAddSmsOpen(true)}
                                  className={`w-full py-2 border-2 border-dashed rounded-xl text-[10.5px] font-bold cursor-pointer flex items-center justify-center gap-1 transition-all duration-500 border-slate-300 ${mTheme.textAccent} hover:bg-slate-50`}
                                >
                                  + Añadir SMS para monitoreo
                                </button>
                              )}
                            </div>
                          )}
                        </div>

                        {/* disclaimer warnings (Important note in Amber) */}
                        <div className="bg-amber-50 border border-amber-200 p-4.5 rounded-2xl flex items-start gap-2.5 text-amber-800 text-[10.5px] font-medium leading-relaxed mt-4 shadow-sm">
                          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                          <div>
                            <strong>Importante:</strong> La app te pedirá confirmar el monto detectado antes de registrarlo oficialmente.
                          </div>
                        </div>

                      </div>

                    </motion.div>
                  )}

                </AnimatePresence>

                {/* Simulated Bottom Navigation bar for mobile shell mockup (Image 5) */}
                <div className="bg-white border-t border-slate-100 px-6 py-2.5 flex items-center justify-between text-slate-400 shrink-0 relative z-30">
                  <button
                    type="button"
                    onClick={() => { setActiveView('dashboard'); playSound('coin'); }}
                    className={`flex flex-col items-center justify-center cursor-pointer ${
                      activeView === 'dashboard' ? `${mTheme.textAccent} font-black` : 'hover:text-slate-600'
                    }`}
                  >
                    <span className="text-[19px]">🏠</span>
                    <span className="text-[8px] font-bold mt-0.5">Inicio</span>
                  </button>
                  <button
                    type="button"
                    className="flex flex-col items-center justify-center cursor-pointer hover:text-slate-600"
                  >
                    <span className="text-[19px]">💳</span>
                    <span className="text-[8px] font-bold mt-0.5">Tarjetas</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => { setActiveView('monitoreo'); playSound('coin'); }}
                    className={`flex flex-col items-center justify-center cursor-pointer ${
                      activeView === 'monitoreo' ? `${mTheme.textAccent} font-black` : 'hover:text-slate-600'
                    }`}
                  >
                    <span className="text-[19px]">⚡</span>
                    <span className="text-[8px] font-bold mt-0.5">Monitoreo</span>
                  </button>
                  <button
                    type="button"
                    className="flex flex-col items-center justify-center cursor-pointer hover:text-slate-600"
                  >
                    <span className="text-[19px]">👥</span>
                    <span className="text-[8px] font-bold mt-0.5">Perfil</span>
                  </button>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
