/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, CheckCircle, Plus, Wallet, ShieldCheck, Heart, User, Award, ArrowUpRight, ArrowDownRight, Lightbulb, MessageSquare, Loader2, HelpCircle, Gift, Calendar, CheckSquare, Clock, ThumbsUp, Trash2 } from 'lucide-react';
import { Chore, Transaction, SavingGoal, LukyExpression, AllowanceCommitment, DreamGoalDetail, DreamActivity, FamilyProfileRole, FamilyProfile } from '../types';
import LukyPocket from './LukyPocket';
import { askLuky } from '../services/gemini';

// Classic list of default saving goals for kids
const DEFAULT_GOALS: SavingGoal[] = [
  { title: '🛹 Patineta Eléctrica', target: 80, current: 24, icon: '🛹' },
  { title: '🎮 Videojuego Favorito', target: 60, current: 45, icon: '🎮' },
  { title: '🧸 Set de Bloques Creativos', target: 35, current: 15, icon: '🧸' },
  { title: '🚲 Bicicleta de Paseo', target: 150, current: 80, icon: '🚲' }
];

// Classic list of pre-configured educational chores/tasks
const DEFAULT_CHORES: Chore[] = [
  { id: '1', title: '🛏️ Tender la cama y ordenar mi cuarto', reward: 3, status: 'pending', category: 'cleaning' },
  { id: '2', title: '📚 Leer 15 minutos en la tarde', reward: 5, status: 'completed', category: 'studying' },
  { id: '3', title: '🐶 Alimentar y cepillar al cachorrito', reward: 4, status: 'approved', category: 'helping' },
  { id: '4', title: '🍎 Compartir juguetes y portarse genial', reward: 4, status: 'pending', category: 'behavior' },
];

const INITIAL_ALLOWANCE_COMMITMENT: AllowanceCommitment = {
  weeklySavingTarget: 15,
  durationWeeks: 4,
  currentWeek: 2,
  weeklySavedAmount: 10,
  parentBonus: 25,
  status: 'active',
  weeksHistory: [
    { weekNumber: 1, saved: 15, target: 15, bonusPaid: true },
    { weekNumber: 2, saved: 10, target: 15, bonusPaid: false },
    { weekNumber: 3, saved: 0, target: 15, bonusPaid: false },
    { weekNumber: 4, saved: 0, target: 15, bonusPaid: false }
  ]
};

const INITIAL_DREAM_GOAL: DreamGoalDetail = {
  id: 'dream-ps5',
  title: '🎮 Consola PlayStation 5',
  cost: 200,
  timeframeWeeks: 4,
  currentWeek: 2,
  status: 'active',
  activities: [
    {
      id: 'da1',
      title: '🧹 Tender mi cama y ordenar mi cuarto',
      days: [
        { dayName: 'Lunes', status: 'approved' },
        { dayName: 'Martes', status: 'approved' },
        { dayName: 'Miércoles', status: 'completed' },
        { dayName: 'Jueves', status: 'pending' },
        { dayName: 'Viernes', status: 'pending' },
        { dayName: 'Sábado', status: 'pending' },
        { dayName: 'Domingo', status: 'pending' }
      ]
    },
    {
      id: 'da2',
      title: '📚 Estudiar inglés 30 mins diarios',
      days: [
        { dayName: 'Lunes', status: 'approved' },
        { dayName: 'Martes', status: 'completed' },
        { dayName: 'Miércoles', status: 'pending' },
        { dayName: 'Jueves', status: 'pending' },
        { dayName: 'Viernes', status: 'pending' },
        { dayName: 'Sábado', status: 'pending' },
        { dayName: 'Domingo', status: 'pending' }
      ]
    },
    {
      id: 'da3',
      title: '🐾 Alimentar y pasear al perro',
      days: [
        { dayName: 'Lunes', status: 'approved' },
        { dayName: 'Martes', status: 'failed' },
        { dayName: 'Miércoles', status: 'pending' },
        { dayName: 'Jueves', status: 'pending' },
        { dayName: 'Viernes', status: 'pending' },
        { dayName: 'Sábado', status: 'pending' },
        { dayName: 'Domingo', status: 'pending' }
      ]
    }
  ]
};

interface SaveSimulatorProps {
  activeProfile: FamilyProfileRole;
  setActiveProfile: (role: FamilyProfileRole) => void;
  parentSelectedChild: 'hijo' | 'hija';
  setParentSelectedChild: (child: 'hijo' | 'hija') => void;
}

export default function SaveSimulator({
  activeProfile,
  setActiveProfile,
  parentSelectedChild,
  setParentSelectedChild
}: SaveSimulatorProps) {
  const currentChild = (activeProfile === 'papa' || activeProfile === 'mama') ? parentSelectedChild : (activeProfile === 'hija' ? 'hija' : 'hijo');
  const activePortal = (activeProfile === 'papa' || activeProfile === 'mama') ? 'parent' : 'child';

  // Hijo Data States
  const [hijoGoals, setHijoGoals] = useState<SavingGoal[]>(DEFAULT_GOALS);
  const [hijoChores, setHijoChores] = useState<Chore[]>(DEFAULT_CHORES);
  const [hijoAllowance, setHijoAllowance] = useState<AllowanceCommitment | null>(INITIAL_ALLOWANCE_COMMITMENT);
  const [hijoDream, setHijoDream] = useState<DreamGoalDetail | null>(INITIAL_DREAM_GOAL);
  const [hijoBalance, setHijoBalance] = useState<number>(45);
  const [hijoTransactions, setHijoTransactions] = useState<Transaction[]>([
    { id: 't1', type: 'deposit', amount: 20, description: '🎉 Regalo de la abuela', date: '2026-05-24' },
    { id: 't2', type: 'chore_reward', amount: 4, description: '🐶 Chore aprobado: Alimentar cachorrito', date: '2026-05-25' },
    { id: 't3', type: 'deposit', amount: 21, description: '💰 Ahorro de mesada acumulado', date: '2026-05-25' },
  ]);

  // Hija Data States
  const [hijaGoals, setHijaGoals] = useState<SavingGoal[]>([
    { title: '🎨 Set de Arte Profesional', target: 50, current: 15, icon: '🎨' },
    { title: '🚲 Bicicleta de Paseo', target: 150, current: 40, icon: '🚲' },
    { title: '🎻 Violín de Práctica', target: 200, current: 50, icon: '🎻' }
  ]);
  const [hijaChores, setHijaChores] = useState<Chore[]>([
    { id: 'g1', title: '🧹 Tender la cama y ordenar mi cuarto', reward: 3, status: 'pending', category: 'cleaning' },
    { id: 'g2', title: '📚 Estudiar violín 20 minutos', reward: 5, status: 'completed', category: 'studying' },
    { id: 'g3', title: '🐈 Alimentar y jugar con el gatito', reward: 4, status: 'approved', category: 'helping' },
  ]);
  const [hijaAllowance, setHijaAllowance] = useState<AllowanceCommitment | null>({
    weeklySavingTarget: 10,
    durationWeeks: 4,
    currentWeek: 1,
    weeklySavedAmount: 5,
    parentBonus: 20,
    status: 'active',
    weeksHistory: [
      { weekNumber: 1, saved: 5, target: 10, bonusPaid: false }
    ]
  });
  const [hijaDream, setHijaDream] = useState<DreamGoalDetail | null>({
    id: 'dream-violin',
    title: '🎻 Violín de Práctica',
    cost: 200,
    timeframeWeeks: 6,
    currentWeek: 1,
    status: 'active',
    activities: [
      {
        id: 'hda1',
        title: '🧹 Ordenar mi cuarto todas las mañanas',
        days: [
          { dayName: 'Lunes', status: 'approved' },
          { dayName: 'Martes', status: 'completed' },
          { dayName: 'Miércoles', status: 'pending' },
          { dayName: 'Jueves', status: 'pending' },
          { dayName: 'Viernes', status: 'pending' },
          { dayName: 'Sábado', status: 'pending' },
          { dayName: 'Domingo', status: 'pending' }
        ]
      },
      {
        id: 'hda2',
        title: '🎻 Practicar las escalas en el violín',
        days: [
          { dayName: 'Lunes', status: 'approved' },
          { dayName: 'Martes', status: 'failed' },
          { dayName: 'Miércoles', status: 'pending' },
          { dayName: 'Jueves', status: 'pending' },
          { dayName: 'Viernes', status: 'pending' },
          { dayName: 'Sábado', status: 'pending' },
          { dayName: 'Domingo', status: 'pending' }
        ]
      }
    ]
  });
  const [hijaBalance, setHijaBalance] = useState<number>(35);
  const [hijaTransactions, setHijaTransactions] = useState<Transaction[]>([
    { id: 'gt1', type: 'deposit', amount: 15, description: '🎂 Regalo de cumpleaños', date: '2026-05-24' },
    { id: 'gt2', type: 'chore_reward', amount: 4, description: '🐱 Chore aprobado: Cuidado de mascota', date: '2026-05-25' },
  ]);

  // Derived state mapping wrappers
  const goals = currentChild === 'hija' ? hijaGoals : hijoGoals;
  const chores = currentChild === 'hija' ? hijaChores : hijoChores;
  const allowanceCommitment = currentChild === 'hija' ? hijaAllowance : hijoAllowance;
  const dreamGoal = currentChild === 'hija' ? hijaDream : hijoDream;
  const walletBalance = currentChild === 'hija' ? hijaBalance : hijoBalance;
  const transactions = currentChild === 'hija' ? hijaTransactions : hijoTransactions;

  // Setters wrappers
  const setGoals = (val: any) => {
    if (currentChild === 'hija') setHijaGoals(val);
    else setHijoGoals(val);
  };
  const setChores = (val: any) => {
    if (currentChild === 'hija') setHijaChores(val);
    else setHijoChores(val);
  };
  const setAllowanceCommitment = (val: any) => {
    if (currentChild === 'hija') setHijaAllowance(val);
    else setHijoAllowance(val);
  };
  const setDreamGoal = (val: any) => {
    if (currentChild === 'hija') setHijaDream(val);
    else setHijoDream(val);
  };
  const setWalletBalance = (val: any) => {
    if (currentChild === 'hija') setHijaBalance(val);
    else setHijoBalance(val);
  };
  const setTransactions = (val: any) => {
    if (currentChild === 'hija') setHijaTransactions(val);
    else setHijoTransactions(val);
  };

  const setActivePortal = (val: 'child' | 'parent') => {
    if (val === 'child') setActiveProfile('hijo');
    else setActiveProfile('papa');
  };

  const THEME_STYLES = {
    hijo: {
      bg: 'bg-gradient-to-br from-slate-50 via-emerald-50/20 to-slate-50',
      cardBg: 'bg-white border-slate-200 text-slate-800',
      text: 'text-slate-800',
      border: 'border-slate-200',
      accent: 'text-luk-purple',
      btn: 'bg-luk-green text-luk-purple hover:bg-[#00D288]',
      shadow: 'shadow-[0_10px_30px_rgba(0,251,163,0.15)]',
      gradient: 'from-luk-purple via-luk-green to-luk-purple-light'
    },
    hija: {
      bg: 'bg-gradient-to-br from-slate-50 via-rose-50/20 to-slate-50',
      cardBg: 'bg-white border-slate-200 text-slate-800',
      text: 'text-slate-800',
      border: 'border-slate-200',
      accent: 'text-rose-600',
      btn: 'bg-rose-500 text-white hover:bg-rose-600',
      shadow: 'shadow-[0_10px_30px_rgba(244,63,94,0.15)]',
      gradient: 'from-rose-500 via-yellow-400 to-rose-600'
    },
    papa: {
      bg: 'bg-gradient-to-br from-[#121829] via-[#1E293B] to-[#121829]',
      cardBg: 'bg-slate-900/60 backdrop-blur-md border-slate-700/50 text-slate-200',
      text: 'text-slate-200',
      border: 'border-slate-700/50',
      accent: 'text-amber-400',
      btn: 'bg-amber-400 text-slate-950 hover:bg-amber-500',
      shadow: 'shadow-[0_10px_30px_rgba(245,158,11,0.15)]',
      gradient: 'from-[#121829] via-amber-400 to-slate-900'
    },
    mama: {
      bg: 'bg-gradient-to-br from-[#2E1065] via-[#4C1D95] to-[#2D126B]',
      cardBg: 'bg-[#1E1B4B]/60 backdrop-blur-md border-violet-800/40 text-slate-200',
      text: 'text-slate-200',
      border: 'border-violet-800/40',
      accent: 'text-pink-400',
      btn: 'bg-pink-500 text-white hover:bg-pink-600',
      shadow: 'shadow-[0_10px_30px_rgba(236,72,153,0.15)]',
      gradient: 'from-[#2E1065] via-pink-400 to-[#1E1B4B]'
    }
  };

  const theme = THEME_STYLES[activeProfile];

  // Selection states
  const [selectedGoalIdx, setSelectedGoalIdx] = useState(1);
  const [childTab, setChildTab] = useState<'goals' | 'allowance' | 'dream'>('goals');
  const [parentTab, setParentTab] = useState<'chores' | 'allowance' | 'dream'>('chores');
  const [selectedDreamDay, setSelectedDreamDay] = useState<'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado' | 'Domingo'>('Miércoles');
  const [proposedWeeklySaving, setProposedWeeklySaving] = useState(15);
  const [proposedWeeks, setProposedWeeks] = useState(4);
  const [parentProposedBonus, setParentProposedBonus] = useState(25);
  const [proposedDreamTitle, setProposedDreamTitle] = useState('');
  const [proposedDreamCost, setProposedDreamCost] = useState(150);
  const [proposedDreamWeeks, setProposedDreamWeeks] = useState(4);
  const [proposedActivitiesList, setProposedActivitiesList] = useState<string[]>([
    '🛏️ Tender mi cama y ordenar mi cuarto',
    '📚 Hacer las tareas antes de jugar',
    '🐕 Alimentar y pasear al perro todos los días'
  ]);
  const [newActivityInput, setNewActivityInput] = useState('');
  const [parentAllowance, setParentAllowance] = useState(15);
  const [lukyExpression, setLukyExpression] = useState<LukyExpression>('neutral');
  const [speech, setSpeech] = useState<string>('¡Hola! Soy Luky. ¿Qué vamos a ahorrar hoy?');
  const [coinAnimating, setCoinAnimating] = useState(false);
  const [inputGoalTitle, setInputGoalTitle] = useState('');
  const [inputGoalPrice, setInputGoalPrice] = useState(50);
  const [customGoalOpen, setCustomGoalOpen] = useState(false);
  const [confettiActive, setConfettiActive] = useState(false);

  // AI Assistant states
  const [chatInput, setChatInput] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Ask Luky AI function integrating the Gemini API and updating the mascot interface
  const handleAskLuky = async (questionText: string) => {
    if (!questionText.trim() || isAiLoading) return;

    setIsAiLoading(true);
    setAiResponse(null);
    setLukyExpression('wink');
    setSpeech('Déjame pensar en eso... 🧠🤔');
    playWebAudioChime('chore');

    // Cycle expressions dynamically for active thinking visual effect
    const expressionsList: LukyExpression[] = ['neutral', 'wink', 'proud', 'happy'];
    let exprIdx = 0;
    const intervalId = setInterval(() => {
      setLukyExpression(expressionsList[exprIdx % expressionsList.length]);
      exprIdx++;
    }, 1500);

    try {
      const activeGoal = goals[selectedGoalIdx] || goals[0];
      const answer = await askLuky(questionText, {
        goalTitle: activeGoal.title,
        goalTarget: activeGoal.target,
        goalCurrent: activeGoal.current,
        walletBalance: walletBalance,
        role: activeProfile
      });

      clearInterval(intervalId);
      setAiResponse(answer);
      // Truncate for the visual speech bubble, the full text shows in chat area
      setSpeech(answer.length > 120 ? answer.substring(0, 117) + '...' : answer);
      setLukyExpression('proud');
      playWebAudioChime('success');
    } catch (error) {
      clearInterval(intervalId);
      setLukyExpression('sad');
      setSpeech('¡Uy! Se me enredaron los cables.');
    } finally {
      setIsAiLoading(false);
      setChatInput('');
    }
  };

  // Luky speech responses that rotate on transactions
  const SAVING_TIPS = [
    '¡Súper! Estás más cerca de tu meta.',
    'Ahorrar es como sembrar una semilla que se convierte en un árbol grande🌲',
    'Intenta siempre ahorrar primero antes de comprar golosinas.',
    '¿Sabías que dividir tu dinero en alcancías te ayuda a planificar mejor?',
    '¡Eres genial manejando tu mesada!',
    'Luky está orgulloso de tu constancia del ahorro 💚',
    'Las metas grandes se logran con pequeñas monedas todos los días.'
  ];

  // Soft Web Audio chime generator to give premium multi-sensory feedback
  const playWebAudioChime = (type: 'coin' | 'success' | 'chore') => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      if (type === 'coin') {
        // High pitched metallic bell/ding
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, ctx.currentTime); // A5
        osc.frequency.exponentialRampToValueAtTime(1760, ctx.currentTime + 0.1); // Slide to A6
        
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
      } else if (type === 'success') {
        // Double sweet arpeggio
        const playTone = (freq: number, start: number, duration: number) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(523.25, ctx.currentTime + start); // C5
          osc.frequency.setValueAtTime(FREQ_TABLE[freq] || freq, ctx.currentTime + start);
          gain.gain.setValueAtTime(0.15, ctx.currentTime + start);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + duration);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime + start);
          osc.stop(ctx.currentTime + start + duration);
        };
        const FREQ_TABLE: { [key: string]: number } = { C: 523.25, E: 659.25, G: 783.99, C2: 1046.5 };
        playTone(523.25, 0, 0.25);
        playTone(659.25, 0.12, 0.25);
        playTone(783.99, 0.24, 0.25);
        playTone(1046.5, 0.36, 0.5);
      } else if (type === 'chore') {
        // A happy light "pop"
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.2);
      }
    } catch (e) {
      // Audio context might be restricted before interaction starts
    }
  };

  // Synchronize current goal status with wallet balance
  useEffect(() => {
    const updated = [...goals];
    if (updated[selectedGoalIdx]) {
      updated[selectedGoalIdx].current = walletBalance;
      setGoals(updated);

      // Check if goal is hit
      if (walletBalance >= updated[selectedGoalIdx].target && !confettiActive) {
        setLukyExpression('excited');
        setSpeech(`¡SÚPER FELICIDADES! 🎉 ¡Has alcanzado tu meta de ${updated[selectedGoalIdx].title}! Eres un genio del ahorro.`);
        setConfettiActive(true);
        playWebAudioChime('success');
      }
    }
  }, [walletBalance, selectedGoalIdx]);

  // Insert a physical coin into Luky
  const handleInsertCoin = (val: number) => {
    if (coinAnimating) return;
    setCoinAnimating(true);
    setLukyExpression('happy');
    setSpeech(`¡Plim! Recibí $${val}. ${SAVING_TIPS[Math.floor(Math.random() * SAVING_TIPS.length)]}`);
    playWebAudioChime('coin');

    setTimeout(() => {
      setWalletBalance(prev => prev + val);
      // Log transaction
      const newTx: Transaction = {
        id: `tx-${Date.now()}`,
        type: 'deposit',
        amount: val,
        description: '🌟 Moneda de ahorro manual',
        date: new Date().toISOString().split('T')[0]
      };
      setTransactions(prev => [newTx, ...prev]);
    }, 700);
  };

  // Complete chore as a child
  const handleCompleteChore = (choreId: string) => {
    setChores(prev => prev.map(ch => {
      if (ch.id === choreId) {
        setSpeech(`¡Genial! Has completado "${ch.title}". Ahora avísale a tus papás para que lo aprueben y te den tus $${ch.reward}.`);
        setLukyExpression('wink');
        playWebAudioChime('chore');
        return { ...ch, status: 'completed' };
      }
      return ch;
    }));
  };

  // Add custom savings goal
  const handleCreateCustomGoal = (e: FormEvent) => {
    e.preventDefault();
    if (!inputGoalTitle.trim()) return;

    const newGoal: SavingGoal = {
      title: inputGoalTitle,
      target: Number(inputGoalPrice),
      current: 0,
      icon: '🎁'
    };

    setGoals([...goals, newGoal]);
    setSelectedGoalIdx(goals.length); // switch selection to the new goal
    setWalletBalance(0); // starts empty
    setInputGoalTitle('');
    setCustomGoalOpen(false);
    setSpeech(`¡Nueva meta creada! Ahorremos para "${newGoal.title}".`);
    setLukyExpression('neutral');
    setConfettiActive(false);
  };

  // Parent: Approve completed chores and deposit reward
  const handleApproveChore = (choreId: string, reward: number, title: string) => {
    setChores(prev => prev.map(ch => {
      if (ch.id === choreId) {
        // Reward transferred from Parent buffer to Luky Wallet
        setWalletBalance(prevBalance => prevBalance + reward);
        setSpeech(`¡Papá/Mamá aprobaron tu tarea! Luky se zampó $${reward} para "${title}". 🚀`);
        setLukyExpression('proud');
        playWebAudioChime('success');
        
        // Log transaction
        const newTx: Transaction = {
          id: `tx-${Date.now()}`,
          type: 'chore_reward',
          amount: reward,
          description: `✅ Tarea: ${title.substring(0, 22)}...`,
          date: new Date().toISOString().split('T')[0]
        };
        setTransactions(prev => [newTx, ...prev]);

        return { ...ch, status: 'approved' };
      }
      return ch;
    }));
  };

  // Reset the game/saving simulator values to allow repeating easily
  const handleResetGoal = () => {
    setWalletBalance(10);
    setConfettiActive(false);
    setLukyExpression('neutral');
    setSpeech('¡Listo! Empecemos a ahorrar de nuevo. Todo esfuerzo cuenta.');
    // reset chores statuses back
    setChores(prev => prev.map((ch, idx) => ({
      ...ch,
      status: idx === 1 ? 'completed' : idx === 2 ? 'approved' : 'pending' as any
    })));
  };

  // 1. Propose Allowance Commitment (Child)
  const handleProposeAllowance = (weeklyTarget: number, weeks: number) => {
    const newCommitment: AllowanceCommitment = {
      weeklySavingTarget: weeklyTarget,
      durationWeeks: weeks,
      currentWeek: 1,
      weeklySavedAmount: 0,
      parentBonus: 0,
      status: 'pending_approval',
      weeksHistory: Array.from({ length: weeks }).map((_, i) => ({
        weekNumber: i + 1,
        saved: 0,
        target: weeklyTarget,
        bonusPaid: false
      }))
    };
    setAllowanceCommitment(newCommitment);
    setLukyExpression('happy');
    setSpeech(`¡Súper! Propusiste ahorrar $${weeklyTarget} semanales por ${weeks} semanas. ¡Ahora pídele a tus papás que lo aprueben en su portal!`);
    playWebAudioChime('chore');
  };

  // 2. Approve Allowance Commitment (Parent)
  const handleApproveAllowance = (bonus: number) => {
    if (!allowanceCommitment) return;
    setAllowanceCommitment({
      ...allowanceCommitment,
      parentBonus: bonus,
      status: 'active'
    });
    setLukyExpression('proud');
    setSpeech(`¡Excelente! Papá aprobó tu compromiso de mesada y sumó un bono de $${bonus} si cumples cada semana. ¡A ahorrar! 🚀`);
    playWebAudioChime('success');
  };

  // 3. Deposit into Weekly Saving Milestone (Child)
  const handleWeeklyAllowanceSave = (amount: number) => {
    if (!allowanceCommitment || allowanceCommitment.status !== 'active') return;
    if (coinAnimating) return;

    setCoinAnimating(true);
    setLukyExpression('excited');
    playWebAudioChime('coin');

    setTimeout(() => {
      // Transfer/deposit from child wallet
      setWalletBalance(prev => Math.max(prev - amount, 0));
      
      setAllowanceCommitment(prev => {
        if (!prev) return null;
        
        const currentWeekSaved = (prev.weeklySavedAmount || 0) + amount;
        const reached = currentWeekSaved >= prev.weeklySavingTarget;

        const updatedWeeks = prev.weeksHistory.map(w => {
          if (w.weekNumber === prev.currentWeek) {
            return { ...w, saved: Math.min(currentWeekSaved, prev.weeklySavingTarget) };
          }
          return w;
        });

        if (reached) {
          setSpeech(`¡GUAU! 🎉 ¡Lograste la meta de ahorro de la semana ${prev.currentWeek}! Avísale a papá para cobrar tu bono de $${prev.parentBonus}.`);
          setLukyExpression('excited');
          setConfettiActive(true);
          playWebAudioChime('success');
        } else {
          setSpeech(`¡Plim! Sumaste $${amount} al ahorro de tu mesada. ¡Faltan $${prev.weeklySavingTarget - currentWeekSaved} para el bono semanal!`);
          setLukyExpression('happy');
        }

        return {
          ...prev,
          weeklySavedAmount: Math.min(currentWeekSaved, prev.weeklySavingTarget),
          weeksHistory: updatedWeeks
        };
      });
      
      const newTx: Transaction = {
        id: `tx-${Date.now()}`,
        type: 'deposit',
        amount: amount,
        description: `💰 Ahorro semana ${allowanceCommitment.currentWeek} de mesada`,
        date: new Date().toISOString().split('T')[0]
      };
      setTransactions(prev => [newTx, ...prev]);
    }, 700);
  };

  // 4. Pay Weekly Allowance Bonus (Parent)
  const handlePayWeeklyAllowanceBonus = () => {
    if (!allowanceCommitment || allowanceCommitment.status !== 'active') return;
    const bonus = allowanceCommitment.parentBonus;

    setWalletBalance(prev => prev + bonus);
    
    setAllowanceCommitment(prev => {
      if (!prev) return null;
      
      const updatedWeeks = prev.weeksHistory.map(w => {
        if (w.weekNumber === prev.currentWeek) {
          return { ...w, bonusPaid: true };
        }
        return w;
      });

      const nextWeek = prev.currentWeek + 1;
      const isFinished = nextWeek > prev.durationWeeks;

      if (isFinished) {
        setSpeech(`¡COMPROMISO CUMPLIDO! 🏆 Ahorraste durante las ${prev.durationWeeks} semanas y papá pagó todos tus bonos. ¡Eres un maestro de las finanzas!`);
        setLukyExpression('proud');
        setConfettiActive(true);
        playWebAudioChime('success');
        return {
          ...prev,
          status: 'completed',
          weeksHistory: updatedWeeks
        };
      } else {
        setSpeech(`¡Bono Pagado! 🎉 Papá te dio $${bonus} adicionales por cumplir el ahorro de la Semana ${prev.currentWeek}. ¡Arrancamos la Semana ${nextWeek}!`);
        setLukyExpression('excited');
        setConfettiActive(true);
        playWebAudioChime('success');
        return {
          ...prev,
          currentWeek: nextWeek,
          weeklySavedAmount: 0,
          weeksHistory: updatedWeeks
        };
      }
    });

    const newTx: Transaction = {
      id: `tx-bonus-${Date.now()}`,
      type: 'deposit',
      amount: bonus,
      description: `🎁 Bono mesada cumplido: Semana ${allowanceCommitment.currentWeek}`,
      date: new Date().toISOString().split('T')[0]
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  // 5. Propose Dream & Chores Goal (Child)
  const handleProposeDream = (title: string, cost: number, weeks: number, activities: string[]) => {
    const dreamActivities: DreamActivity[] = activities.map((act, i) => ({
      id: `da-${Date.now()}-${i}`,
      title: act,
      days: [
        { dayName: 'Lunes', status: 'pending' },
        { dayName: 'Martes', status: 'pending' },
        { dayName: 'Miércoles', status: 'pending' },
        { dayName: 'Jueves', status: 'pending' },
        { dayName: 'Viernes', status: 'pending' },
        { dayName: 'Sábado', status: 'pending' },
        { dayName: 'Domingo', status: 'pending' }
      ]
    }));

    const newDream: DreamGoalDetail = {
      id: `dream-${Date.now()}`,
      title: `🌟 ${title}`,
      cost: cost,
      timeframeWeeks: weeks,
      currentWeek: 1,
      activities: dreamActivities,
      status: 'pending_approval'
    };

    setDreamGoal(newDream);
    setLukyExpression('wink');
    setSpeech(`¡Wow! Propusiste tu sueño "${title}" por $${cost}. Papá revisará el trato y las tareas en su panel.`);
    playWebAudioChime('chore');
  };

  // 6. Approve Dream (Parent)
  const handleApproveDream = () => {
    if (!dreamGoal) return;
    setDreamGoal({
      ...dreamGoal,
      status: 'active'
    });
    setLukyExpression('excited');
    setSpeech(`¡Increíble! Papá aprobó el trato de tu sueño "${dreamGoal.title}". ¡A realizar tus tareas para ganar ese gran premio! 🚲🎮`);
    playWebAudioChime('success');
  };

  // 7. Child Marks Dream Activity as Done (Child)
  const handleCompleteDreamActivity = (actId: string) => {
    if (!dreamGoal) return;
    setDreamGoal(prev => {
      if (!prev) return null;
      const updated = prev.activities.map(act => {
        if (act.id === actId) {
          setSpeech(`¡Excelente! Marcaste "${act.title}" como lista. Papá la revisará para validar tu progreso.`);
          setLukyExpression('happy');
          playWebAudioChime('chore');
          return { ...act, status: 'completed' as const };
        }
        return act;
      });
      return { ...prev, activities: updated };
    });
  };

  // 8. Parent Approves Dream Activity (Parent)
  const handleParentApproveDreamActivity = (actId: string) => {
    if (!dreamGoal) return;
    setDreamGoal(prev => {
      if (!prev) return null;
      let titleApproved = '';
      const updated = prev.activities.map(act => {
        if (act.id === actId) {
          titleApproved = act.title;
          return { ...act, status: 'approved' as const };
        }
        return act;
      });

      const allApproved = updated.every(act => act.status === 'approved');
      if (allApproved) {
        setSpeech(`¡FELICITACIONES! 🏆 Completaste todas las tareas de tu sueño "${prev.title}". ¡Papá te entregará tu gran recompensa de $${prev.cost}!`);
        setLukyExpression('proud');
        setConfettiActive(true);
        playWebAudioChime('success');
        
        setWalletBalance(w => w + prev.cost);
        
        const newTx: Transaction = {
          id: `tx-dream-${Date.now()}`,
          type: 'deposit',
          amount: prev.cost,
          description: `🏆 ¡Sueño Cumplido! Recompensa: ${prev.title}`,
          date: new Date().toISOString().split('T')[0]
        };
        setTransactions(txs => [newTx, ...txs]);

        return { ...prev, activities: updated, status: 'completed' as const };
      } else {
        setSpeech(`¡Aprobado! Papá validó tu tarea "${titleApproved}". ¡Sigamos con el compromiso!`);
        setLukyExpression('excited');
        playWebAudioChime('success');
        return { ...prev, activities: updated };
      }
    });
  };

  // 9. Reset or Cancel Commitment/Dream
  const handleResetAllowanceCommitment = () => {
    setAllowanceCommitment(null);
    setSpeech('Compromiso de mesada reiniciado. ¿Hacemos un nuevo trato?');
    setLukyExpression('neutral');
  };

  const handleResetDreamGoal = () => {
    setDreamGoal(null);
    setSpeech('Meta de sueño reiniciada. ¡Apunta alto para tu próximo regalo!');
    setLukyExpression('neutral');
  };

  const currentGoalObj = goals[selectedGoalIdx] || goals[0];
  const progressPercent = Math.min(Math.round((currentGoalObj.current / currentGoalObj.target) * 100), 100);

  return (
    <section id="conoce-a-luky" className="py-20 px-4 md:px-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Decorative badge */}
        <div className="flex justify-center mb-4">
          <span className="bg-luk-purple/10 text-luk-purple text-xs font-bold font-mono tracking-wider px-3.5 py-1.5 rounded-full uppercase flex items-center gap-1.5 border border-luk-purple/15">
            <Sparkles className="w-3.5 h-3.5 text-luk-green" /> 
            Demostración Interactiva de LUK
          </span>
        </div>

        {/* Dynamic header title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-luk-purple tracking-tight leading-tight">
            Experimenten juntos <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-luk-purple-light to-luk-green">la magia del ahorro</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base md:text-lg font-semibold font-sans">
            ¡Prueben nuestro simulador en vivo en familia! Jueguen como el hijo ahorrador para ver crecer sus sueños completando misiones con una sonrisa, o entren como papás para guiar y premiar con amor el esfuerzo de su pequeño gran genio. ¡Empiecen ahora!
          </p>
        </div>

        {/* Dashboard Frame */}
        <div className={`bg-white border-[3px] rounded-3xl shadow-xl overflow-hidden flex flex-col transition-all duration-500 ${theme.border} ${theme.shadow}`}>
          
          {/* Top Panel Bar- Selection between Child and Parent */}
          <div className="bg-luk-purple px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-b-[3px] border-luk-purple">
            
            {/* Logo/Identity indicator */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 select-none">
                <img 
                  src="/images/luk_happy.png" 
                  alt="LUK Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-display font-black text-white text-lg tracking-wide">LUK Studio</span>
                <span className="text-[10px] font-mono block text-luk-green leading-none uppercase">Simulador de Aprendizaje</span>
              </div>
            </div>

            {/* Family Profile Switcher (Netflix-style Profile selector) */}
            <div className="flex items-center gap-2 sm:gap-3 bg-luk-purple-dark p-1 rounded-2xl border border-luk-purple-light/40 overflow-x-auto max-w-full">
              {([
                { role: 'papa', name: 'Papá Luky', avatar: '/images/father_neutral.png', text: '¡Bienvenido al Portal de Papás! Aquí apruebas tareas y gestionas la billetera.', expression: 'proud', sound: 'success' },
                { role: 'mama', name: 'Mamá Luky', avatar: '/images/mother_neutral.png', text: '¡Bienvenida Mamá! Supervisa el avance financiero y premia las metas de tus pequeños.', expression: 'proud', sound: 'success' },
                { role: 'hijo', name: 'Hijo (Luky)', avatar: '/images/luk_neutral.png', text: '¡Hola amiguito! Vamos a ahorrar monedas para tus metas y divertirte jugando.', expression: 'neutral', sound: 'chore' },
                { role: 'hija', name: 'Hija (LUK)', avatar: '/images/daughter_neutral.png', text: '¡Hola princesa! Registra tus ahorros, haz tus tareas y cumple tus sueños.', expression: 'neutral', sound: 'chore' }
              ] as const).map(p => (
                <button
                  key={p.role}
                  type="button"
                  onClick={() => {
                    setActiveProfile(p.role);
                    setLukyExpression(p.expression);
                    setSpeech(p.text);
                    playWebAudioChime(p.sound);
                  }}
                  className={`flex flex-col sm:flex-row items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[10px] sm:text-xs font-black transition-all cursor-pointer ${
                    activeProfile === p.role
                      ? (p.role === 'papa' ? 'bg-amber-400 text-slate-950 shadow-md ring-2 ring-amber-300/40' :
                         p.role === 'mama' ? 'bg-pink-500 text-white shadow-md ring-2 ring-pink-300/40' :
                         p.role === 'hijo' ? 'bg-luk-green text-luk-purple shadow-md ring-2 ring-emerald-300/40' :
                         'bg-rose-500 text-white shadow-md ring-2 ring-rose-300/40')
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <img
                    src={p.avatar}
                    alt={p.name}
                    className="w-5 h-5 sm:w-6.5 sm:h-6.5 object-contain rounded-full border border-white/25 bg-luk-purple-dark"
                  />
                  <span className="hidden sm:inline font-sans font-extrabold">{p.name}</span>
                </button>
              ))}
            </div>

            {/* Current Balance Bubble */}
            <div className="bg-luk-purple-dark text-white font-mono text-sm px-4 py-1.5 rounded-full border border-luk-green/30 flex items-center gap-2">
              <Wallet className="w-4 h-4 text-luk-green" />
              <span>Ahorro: </span>
              <span className="font-bold text-luk-green text-base">${walletBalance}.00</span>
            </div>
            
          </div>

          {/* Main Simulator Split Screen */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
            
            {/* Left Column (Luky Character Interactive Interface) */}
            <div className={`lg:col-span-5 border-r-0 lg:border-r-[3px] lg:border-b-0 border-b-[3.5px] p-8 flex flex-col items-center justify-center relative min-h-[360px] transition-all duration-500 ${theme.bg} ${theme.border}`}>
              
              {/* Confetti Celebration Overlay */}
              {confettiActive && (
                <div className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center overflow-hidden">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute text-center bg-transparent w-full h-full"
                  >
                    {/* Tiny visual sparks floating */}
                    {Array.from({ length: 15 }).map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute text-lg"
                        style={{
                          left: `${Math.random() * 80 + 10}%`,
                          top: `${Math.random() * 80 + 10}%`,
                        }}
                        animate={{
                          y: [-25, 40],
                          scale: [0.5, 1.2, 0.4],
                          rotate: [0, 360],
                          opacity: [0, 1, 0]
                        }}
                        transition={{
                          duration: Math.random() * 2 + 1.5,
                          repeat: Infinity,
                          delay: Math.random() * 1.5
                        }}
                      >
                        {['🎉', '✨', '⚡', '⭐', '🦖', '🍭', '🍕'][i % 7]}
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              )}

              {/* Luky face expression switcher buttons (similar to Image 1 variety) */}
              <div className="absolute top-4 left-4 bg-white/70 backdrop-blur-md border border-slate-200 px-2.5 py-1.5 rounded-xl z-20 flex flex-col gap-1.5">
                <span className="text-[10px] font-bold text-slate-400 font-mono text-center block mb-1">Gesto</span>
                <div className="flex gap-1">
                  {(['neutral', 'angry', 'happy', 'heart-eyes', 'wink', 'proud', 'sad', 'surprised', 'excited'] as LukyExpression[]).map((exp) => (
                    <button
                      key={exp}
                      onClick={() => {
                        setLukyExpression(exp);
                        if (exp === 'happy') setSpeech('¡Qué felicidad! ¿Listo para ahorrar con energía?');
                        if (exp === 'angry') setSpeech('Grrr... ¡no gastes el dinero de tus metas!');
                        if (exp === 'heart-eyes') setSpeech('¡Amo ver crecer nuestro chanchito digital!');
                        if (exp === 'sad') setSpeech('Ouch, ¡nuestro saldo extrañará tus monedas!');
                        if (exp === 'wink') setSpeech('¡Shh! Un secreto sobre el ahorro: constancia.');
                        if (exp === 'proud') setSpeech('¡Ahorrando soy un verdadero genio!');
                        if (exp === 'neutral') setSpeech('¡LUK siempre te ayuda a administrar tu plata!');
                        if (exp === 'surprised') setSpeech('¡Oh! ¡Eso sí que me sorprendió de verdad! 😮');
                        if (exp === 'excited') setSpeech('¡Súuuuper! ¡Esto está genial, me muero de emoción! 😆🚀');
                      }}
                      className={`w-6 h-6 rounded flex items-center justify-center text-xs border transition-all ${
                        lukyExpression === exp
                          ? 'bg-luk-purple text-white border-luk-purple scale-110 shadow-sm'
                          : 'bg-white hover:bg-slate-100 border-slate-300 text-slate-600'
                      }`}
                      title={`Cambiar a gesto: ${exp}`}
                    >
                      {exp === 'neutral' && '🙂'}
                      {exp === 'angry' && '😡'}
                      {exp === 'happy' && '😊'}
                      {exp === 'heart-eyes' && '😍'}
                      {exp === 'wink' && '😉'}
                      {exp === 'proud' && '😎'}
                      {exp === 'sad' && '😢'}
                      {exp === 'surprised' && '😮'}
                      {exp === 'excited' && '😆'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Character Pocket container wrapper */}
              <div className="my-6">
                <LukyPocket
                  expression={lukyExpression}
                  coinAnimated={coinAnimating}
                  onCoinAnimationComplete={() => setCoinAnimating(false)}
                  scale={1.05}
                  speechBubble={speech}
                  role={activeProfile}
                />
              </div>

              {/* Interactive feedback tip under Luky */}
              <div className="mt-4 bg-luk-purple/5 border border-luk-purple/10 px-5 py-3 rounded-2xl w-full max-w-[320px] text-center flex items-start gap-2.5">
                <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <p className="text-[11px] text-luk-purple text-left leading-relaxed font-medium">
                  {activePortal === 'child' 
                    ? 'TIP PARA TI: ¡Haz click sobre las monedas o completa tareas para ver cómo se llena a Luky de felicidad!'
                    : 'TIP PARA PAPÁ: Activa recompensas por tareas realizadas que promuevan la responsabilidad y el buen comportamiento infantil.'
                  }
                </p>
              </div>

            </div>

            {/* Right Column (Controller SandBox) */}
            <div className={`lg:col-span-7 p-8 flex flex-col justify-between transition-all duration-500 ${theme.cardBg}`}>
              
              <AnimatePresence mode="wait">
                {activePortal === 'child' ? (
                  // Child interface view
                  <motion.div
                    key="child-view"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6 flex-1 flex flex-col justify-between"
                  >
                    
                    {/* Sub-navigation tabs for Child Portal */}
                    <div className="flex border-b border-slate-200 gap-1 text-[11px] font-bold">
                      <button
                        type="button"
                        onClick={() => {
                          setChildTab('goals');
                          setSpeech('¡Aquí puedes ver tus metas de ahorro básicas y tirar monedas a tu chanchito! 🐷');
                          setLukyExpression('neutral');
                        }}
                        className={`pb-3 px-3 transition-all border-b-[3px] flex items-center gap-1.5 cursor-pointer ${
                          childTab === 'goals'
                            ? 'border-luk-purple text-luk-purple font-black scale-105'
                            : 'border-transparent text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        <Award className="w-3.5 h-3.5" />
                        Metas Básicas
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setChildTab('allowance');
                          setSpeech(allowanceCommitment ? '¡Vamos a cumplir el compromiso semanal para ganar el bono de papá! 💰' : '¿Te gustaría comprometerte a un ahorro semanal para ganar un bono extra de mesada? 🤝');
                          setLukyExpression('wink');
                        }}
                        className={`pb-3 px-3 transition-all border-b-[3px] flex items-center gap-1.5 cursor-pointer ${
                          childTab === 'allowance'
                            ? 'border-luk-purple text-luk-purple font-black scale-105'
                            : 'border-transparent text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        <Wallet className="w-3.5 h-3.5" />
                        Ahorro de Mesada
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setChildTab('dream');
                          setSpeech(dreamGoal ? `¡Tus tareas para tu ${dreamGoal.title.split(' ').slice(1).join(' ') || dreamGoal.title}! Cada logro te acerca al premio. 🌟` : '¿Cuál es tu gran sueño o regalo ideal? ¡Definamos las actividades para ganarlo! 🚲🎮');
                          setLukyExpression('happy');
                        }}
                        className={`pb-3 px-3 transition-all border-b-[3px] flex items-center gap-1.5 cursor-pointer ${
                          childTab === 'dream'
                            ? 'border-luk-purple text-luk-purple font-black scale-105'
                            : 'border-transparent text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        <Gift className="w-3.5 h-3.5" />
                        Sueño / Regalo
                      </button>
                    </div>

                    {/* Tab Contents */}
                    <div className="flex-1">
                      {childTab === 'goals' && (
                        <div className="space-y-6">
                          {/* Goal Card selection block */}
                          <div>
                            <div className="flex items-center justify-between mb-3.5">
                              <h3 className="text-sm font-bold text-luk-purple font-mono uppercase tracking-wider flex items-center gap-1.5">
                                <Award className="w-4 h-4 text-luk-green" /> 
                                Mi Meta de Ahorro
                              </h3>
                              <button
                                type="button"
                                onClick={() => setCustomGoalOpen(!customGoalOpen)}
                                className="text-xs font-bold text-[#FF6B4A] border border-[#FF6B4A]/30 px-2.5 py-1 rounded-lg hover:bg-red-50 flex items-center gap-1 cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" /> Nueva Meta
                              </button>
                            </div>

                            {customGoalOpen && (
                              <motion.form
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                onSubmit={handleCreateCustomGoal}
                                className="bg-slate-50 border-[2px] border-slate-200 p-4 rounded-2xl mb-4 text-xs space-y-3"
                              >
                                <div className="grid grid-cols-2 gap-3">
                                  <div>
                                    <label className="block text-slate-500 mb-1 font-semibold">¿Qué quieres comprar?</label>
                                    <input
                                      type="text"
                                      value={inputGoalTitle}
                                      onChange={(e) => setInputGoalTitle(e.target.value)}
                                      placeholder="Ej: 🍕 Fiesta de pizza, 🏹 Arco"
                                      className="w-full bg-white border border-slate-300 rounded-lg p-2 font-medium"
                                      required
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-slate-500 mb-1 font-semibold">¿Cuánto cuesta? ($)</label>
                                    <input
                                      type="number"
                                      min="5"
                                      max="500"
                                      value={inputGoalPrice}
                                      onChange={(e) => setInputGoalPrice(Number(e.target.value))}
                                      className="w-full bg-white border border-slate-300 rounded-lg p-2 font-mono font-bold"
                                      required
                                    />
                                  </div>
                                </div>
                                <div className="flex justify-end gap-2 text-xs">
                                  <button
                                    type="button"
                                    onClick={() => setCustomGoalOpen(false)}
                                    className="px-3 py-1.5 border border-slate-300 rounded-lg font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
                                  >
                                    Cancelar
                                  </button>
                                  <button
                                    type="submit"
                                    className="px-4 py-1.5 bg-luk-purple text-white rounded-lg font-bold hover:bg-luk-purple-light cursor-pointer"
                                  >
                                    Agregar Meta
                                  </button>
                                </div>
                              </motion.form>
                            )}

                            {/* Goal Grid */}
                            <div className="grid grid-cols-2 gap-3 mb-4">
                              {goals.map((g, idx) => (
                                <div
                                  key={g.title}
                                  onClick={() => {
                                    setSelectedGoalIdx(idx);
                                    setWalletBalance(g.current);
                                    setSpeech(`Cambiamos de meta a: ${g.title}. Necesitamos ahorrar $${g.target}.`);
                                    setLukyExpression('neutral');
                                    setConfettiActive(false);
                                  }}
                                  className={`p-3.5 rounded-2xl border-2 text-left cursor-pointer transition-all ${
                                    selectedGoalIdx === idx
                                      ? 'bg-luk-purple/5 border-luk-purple shadow-sm'
                                      : 'bg-slate-50 hover:bg-white hover:border-slate-300 border-transparent'
                                  }`}
                                >
                                  <div className="flex items-center gap-2 text-sm font-bold text-luk-purple">
                                    <span className="text-xl leading-none">{g.icon}</span>
                                    <span className="truncate">{g.title.split(' ').slice(1).join(' ') || g.title}</span>
                                  </div>
                                  <div className="mt-2.5 flex items-baseline justify-between">
                                    <span className="text-[10px] font-semibold text-slate-400 font-mono">Meta</span>
                                    <span className="font-mono text-xs font-black text-luk-purple-dark">${g.target}</span>
                                  </div>
                                </div>
                              ))}
                            </div>

                            {/* Active Saving Process bar */}
                            <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-2xl relative overflow-hidden">
                              <div className="flex justify-between items-center text-xs mb-1.5 font-bold text-slate-600">
                                <span className="truncate max-w-[200px]">Ahorrando para: <strong>{currentGoalObj.title}</strong></span>
                                <span className="font-mono text-luk-purple text-sm">{progressPercent}%</span>
                              </div>
                              
                              {/* Progress Bar background */}
                              <div className="w-full bg-slate-200 h-4 rounded-full overflow-hidden flex items-center relative">
                                <motion.div
                                  className="bg-gradient-to-r from-luk-purple to-luk-green h-full rounded-full"
                                  style={{ width: `${progressPercent}%` }}
                                  initial={{ width: 0 }}
                                  animate={{ width: `${progressPercent}%` }}
                                  transition={{ duration: 0.8, ease: 'easeOut' }}
                                />
                              </div>

                              <div className="flex justify-between items-center mt-2.5 text-[11px] font-mono font-medium text-slate-500">
                                <span>Ahorrado: <strong className="text-luk-purple-dark text-xs">${walletBalance}</strong></span>
                                <span>Falta: <strong className="text-slate-700 text-xs">${Math.max(currentGoalObj.target - walletBalance, 0)}</strong></span>
                              </div>

                              {progressPercent >= 100 && (
                                <div className="text-center mt-3 bg-amber-100 text-amber-800 text-[11px] font-bold py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 border border-amber-200">
                                  <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
                                  ¡Meta Cumplida! ¡Consigue tu premio con tus papás!
                                  <button
                                    type="button"
                                    onClick={handleResetGoal}
                                    className="ml-auto underline text-xs text-amber-900 cursor-pointer hover:font-black"
                                  >
                                    Reiniciar
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Simulation controls triggers */}
                          <div>
                            <h4 className="text-xs font-bold text-luk-purple font-mono uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                              <Wallet className="w-4 h-4 text-luk-green" /> 
                              Tirar Monedas al Chanchito Luky
                            </h4>
                            <div className="grid grid-cols-3 gap-3 mb-6">
                              {[1, 5, 10].map(val => (
                                <button
                                  type="button"
                                  key={val}
                                  disabled={coinAnimating}
                                  onClick={() => handleInsertCoin(val)}
                                  className={`group relative overflow-hidden border-2 bg-gradient-to-br from-white to-[#F7F5FC] hover:to-white border-luk-purple font-display rounded-2xl py-3 px-4 flex flex-col items-center justify-center cursor-pointer hover:shadow-md transition-all active:scale-95 ${
                                    coinAnimating ? 'opacity-60 cursor-not-allowed' : ''
                                  }`}
                                >
                                  <span className="w-10 h-10 bg-luk-green border-[2.5px] border-luk-purple rounded-full flex items-center justify-center font-black text-luk-purple text-lg shadow-sm group-hover:scale-110 group-hover:bg-luk-green-hover transition-transform">
                                    S
                                  </span>
                                  <span className="text-xs font-bold font-mono text-luk-purple mt-2">Ahorrar +${val}</span>
                                </button>
                              ))}
                            </div>

                            {/* Educational Chores Sandbox list */}
                            <div>
                              <div className="flex justify-between items-center mb-3">
                                <h4 className="text-xs font-bold text-luk-purple font-mono uppercase tracking-wider flex items-center gap-1.5">
                                  <CheckCircle className="w-4 h-4 text-luk-green" /> 
                                  Misiones del Día: Ganar Mi Mesada
                                </h4>
                                <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
                                  Aprende Jugando
                                </span>
                              </div>

                              <div className="space-y-2.5 max-h-[190px] overflow-y-auto pr-1">
                                {chores.map(ch => (
                                  <div
                                    key={ch.id}
                                    className={`p-3 rounded-2xl border flex items-center justify-between text-xs transition-all ${
                                      ch.status === 'approved'
                                        ? 'bg-slate-50/50 border-slate-200/50 text-slate-400 opacity-70'
                                        : 'bg-white border-slate-200 hover:border-slate-300'
                                    }`}
                                  >
                                    <div className="flex-1 min-w-0 pr-4">
                                      <p className={`font-semibold text-slate-800 truncate ${ch.status === 'approved' ? 'line-through' : ''}`}>
                                        {ch.title}
                                      </p>
                                      <div className="flex items-center gap-2 mt-1">
                                        <span className="text-[10px] bg-luk-purple/10 text-luk-purple px-1.5 py-0.5 rounded-full font-bold">
                                          Recompensa: <strong className="font-mono text-xs font-extrabold text-luk-purple-light">${ch.reward}</strong>
                                        </span>
                                        {ch.status === 'completed' && (
                                          <span className="text-[9px] bg-amber-100 text-amber-700 px-1.5 rounded-full font-bold">
                                            ⏰ Enviada a Papás
                                          </span>
                                        )}
                                        {ch.status === 'approved' && (
                                          <span className="text-[9px] bg-emerald-100 text-emerald-700 px-1.5 rounded-full font-bold">
                                            💸 Pagada
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                    
                                    <div>
                                      {ch.status === 'pending' && (
                                        <button
                                          type="button"
                                          onClick={() => handleCompleteChore(ch.id)}
                                          className="bg-luk-purple hover:bg-luk-purple-light text-white font-bold py-1.5 px-3 rounded-xl transition-colors cursor-pointer text-xs"
                                        >
                                          ¡Completar!
                                        </button>
                                      )}
                                      {ch.status === 'completed' && (
                                        <div className="text-slate-400 italic text-[11px] font-medium font-mono">Esperando aprobación</div>
                                      )}
                                      {ch.status === 'approved' && (
                                        <CheckCircle className="w-5 h-5 text-emerald-500 fill-emerald-100" />
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {childTab === 'allowance' && (
                        <div className="space-y-5 text-left">
                          {!allowanceCommitment || allowanceCommitment.status === 'completed' ? (
                            <form
                              onSubmit={(e) => {
                                e.preventDefault();
                                handleProposeAllowance(proposedWeeklySaving, proposedWeeks);
                              }}
                              className="bg-slate-50 border-[2.5px] border-luk-purple/30 p-5 rounded-2xl text-xs space-y-4"
                            >
                              <div className="flex items-center gap-2 border-b border-slate-200 pb-2.5">
                                <Wallet className="w-5 h-5 text-luk-purple" />
                                <div>
                                  <h3 className="font-bold text-luk-purple text-sm">Comprométete a Ahorrar Semanalmente</h3>
                                  <p className="text-[10px] text-slate-500">Si cumples, ¡papá te pagará un bono extra pactado de su mesada!</p>
                                </div>
                              </div>

                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-slate-600 mb-1 font-bold">¿Cuánto vas a ahorrar por semana?</label>
                                  <div className="flex items-center gap-2">
                                    <span className="text-base font-black text-luk-purple-dark">$</span>
                                    <input
                                      type="number"
                                      min="5"
                                      max="100"
                                      value={proposedWeeklySaving}
                                      onChange={(e) => setProposedWeeklySaving(Number(e.target.value))}
                                      className="w-full bg-white border border-slate-300 rounded-lg p-2 font-mono font-bold text-sm text-luk-purple-light"
                                      required
                                    />
                                  </div>
                                </div>

                                <div>
                                  <label className="block text-slate-600 mb-1 font-bold">¿Por cuántas semanas? (Plazo)</label>
                                  <select
                                    value={proposedWeeks}
                                    onChange={(e) => setProposedWeeks(Number(e.target.value))}
                                    className="w-full bg-white border border-slate-300 rounded-lg p-2 font-mono font-bold text-slate-700"
                                  >
                                    {[2, 3, 4, 6, 8, 12].map(w => (
                                      <option key={w} value={w}>{w} Semanas</option>
                                    ))}
                                  </select>
                                </div>
                              </div>

                              <div className="bg-luk-green/10 border border-luk-green/30 p-3 rounded-xl flex items-start gap-2">
                                <Sparkles className="w-4.5 h-4.5 text-luk-green shrink-0 mt-0.5" />
                                <p className="text-[10.5px] text-luk-purple font-medium leading-relaxed">
                                  <strong>Tip de Luky:</strong> Ahorrar una parte fija de tu mesada semanalmente crea el gran hábito de la constancia. ¡Papá verá tu propuesta y pactará un bono adicional de $20 o $30 para ti!
                                </p>
                              </div>

                              <button
                                type="submit"
                                className="w-full py-2.5 bg-luk-purple hover:bg-luk-purple-light text-white rounded-xl font-bold transition-all shadow-md active:scale-95 cursor-pointer text-xs uppercase tracking-wider"
                              >
                                🤝 Enviar Propuesta a Papá
                              </button>
                            </form>
                          ) : allowanceCommitment.status === 'pending_approval' ? (
                            <div className="bg-amber-50/70 border-2 border-dashed border-amber-300 p-6 rounded-2xl text-center space-y-4">
                              <div className="w-12 h-12 bg-amber-100 border border-amber-300 rounded-full flex items-center justify-center mx-auto text-xl">
                                ⌛
                              </div>
                              <div>
                                <h3 className="font-bold text-amber-800 text-sm">Contrato de Mesada en Revisión</h3>
                                <p className="text-slate-600 text-[11px] mt-1 max-w-sm mx-auto">
                                  Le propusiste a papá ahorrar <strong className="text-luk-purple font-mono">${allowanceCommitment.weeklySavingTarget} semanales</strong> durante <strong className="text-luk-purple font-mono">{allowanceCommitment.durationWeeks} semanas</strong>.
                                </p>
                              </div>
                              <div className="bg-white/80 border border-amber-200 px-4 py-2.5 rounded-xl text-[10.5px] text-amber-800 font-bold inline-block animate-pulse">
                                🔒 Esperando que papá asigne el bono ($20, $30...) en su Portal
                              </div>
                              <div>
                                <button
                                  type="button"
                                  onClick={handleResetAllowanceCommitment}
                                  className="text-xs text-slate-400 hover:text-slate-600 underline font-medium cursor-pointer"
                                >
                                  Cancelar y proponer otro trato
                                </button>
                              </div>
                            </div>
                          ) : (
                            // Commitment is ACTIVE
                            <div className="space-y-5">
                              {/* Active Card status */}
                              <div className="bg-gradient-to-br from-luk-purple to-luk-purple-dark text-white p-5 rounded-2xl space-y-3 relative overflow-hidden shadow-md">
                                <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/5 rounded-full pointer-events-none" />
                                <div className="flex justify-between items-center">
                                  <span className="text-[10px] bg-luk-green text-luk-purple font-mono font-black px-2.5 py-0.5 rounded-full uppercase">
                                    Compromiso Activo
                                  </span>
                                  <span className="text-xs font-mono font-bold text-luk-green">Semana {allowanceCommitment.currentWeek} de {allowanceCommitment.durationWeeks}</span>
                                </div>

                                <div className="space-y-1">
                                  <span className="text-[10px] text-slate-300 block font-semibold">META DE LA SEMANA ACTUAL:</span>
                                  <div className="flex items-baseline gap-2">
                                    <span className="font-mono text-2xl font-black text-luk-green">${allowanceCommitment.weeklySavedAmount}</span>
                                    <span className="text-slate-300 text-sm font-semibold">/ de ${allowanceCommitment.weeklySavingTarget} ahorrados</span>
                                  </div>
                                </div>

                                {/* Current week Progress Bar */}
                                <div className="w-full bg-white/20 h-2.5 rounded-full overflow-hidden">
                                  <div 
                                    className="bg-luk-green h-full rounded-full transition-all duration-500" 
                                    style={{ width: `${Math.min((allowanceCommitment.weeklySavedAmount / allowanceCommitment.weeklySavingTarget) * 100, 100)}%` }}
                                  />
                                </div>

                                <div className="flex justify-between items-center text-[10.5px] font-medium pt-1">
                                  <span className="text-slate-300">Bono acordado con papá: <strong className="text-luk-green">${allowanceCommitment.parentBonus} extra</strong></span>
                                  <span>
                                    {allowanceCommitment.weeklySavedAmount >= allowanceCommitment.weeklySavingTarget ? (
                                      <strong className="text-luk-green animate-pulse">¡Meta de la semana lograda! 🎉</strong>
                                    ) : (
                                      `Falta: $${allowanceCommitment.weeklySavingTarget - allowanceCommitment.weeklySavedAmount}`
                                    )}
                                  </span>
                                </div>
                              </div>

                              {/* Save Weekly Coins Actions */}
                              {allowanceCommitment.weeklySavedAmount < allowanceCommitment.weeklySavingTarget && (
                                <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl">
                                  <h4 className="text-xs font-bold text-luk-purple font-mono uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                                    <Sparkles className="w-4 h-4 text-luk-green" />
                                    Tirar Monedas al Ahorro de la Semana {allowanceCommitment.currentWeek}
                                  </h4>
                                  <div className="grid grid-cols-3 gap-2">
                                    {[1, 2, 5].map(val => (
                                      <button
                                        type="button"
                                        key={val}
                                        disabled={coinAnimating || walletBalance < val}
                                        onClick={() => handleWeeklyAllowanceSave(val)}
                                        className={`py-2 px-3 bg-white border border-slate-200 rounded-xl font-mono font-bold text-xs hover:border-luk-purple text-luk-purple hover:bg-slate-50 cursor-pointer flex flex-col items-center gap-0.5 shadow-sm transition-transform active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed`}
                                      >
                                        <span className="text-luk-green font-black">+${val}</span>
                                        <span className="text-[9px] text-slate-400 font-sans font-semibold">De mi ahorro</span>
                                      </button>
                                    ))}
                                  </div>
                                  {walletBalance < 1 && (
                                    <p className="text-[9.5px] text-[#FF6B4A] font-bold mt-2 text-center">
                                      ⚠️ No tienes monedas suficientes en tu saldo principal de Luky. ¡Consigue más mesada haciendo misiones básicas!
                                    </p>
                                  )}
                                </div>
                              )}

                              {/* Weekly Timeline history */}
                              <div>
                                <h4 className="text-xs font-bold text-luk-purple font-mono uppercase tracking-wider mb-2.5">
                                  Historial y Progreso del Trato
                                </h4>
                                <div className="grid grid-cols-4 gap-2">
                                  {allowanceCommitment.weeksHistory.map(w => {
                                    const isCurrent = w.weekNumber === allowanceCommitment.currentWeek;
                                    const isDone = w.saved >= w.target;
                                    return (
                                      <div
                                        key={w.weekNumber}
                                        className={`p-2.5 rounded-xl border text-center text-xs space-y-1 relative ${
                                          isCurrent
                                            ? 'border-luk-purple bg-luk-purple/5 ring-2 ring-luk-purple/20'
                                            : isDone
                                            ? 'border-emerald-200 bg-emerald-50/50'
                                            : 'border-slate-200 bg-slate-50'
                                        }`}
                                      >
                                        <span className="text-[10px] text-slate-400 font-bold block">Semana {w.weekNumber}</span>
                                        <div className="text-base">
                                          {w.bonusPaid ? '🎁' : isDone ? '✅' : isCurrent ? '⏳' : '🔒'}
                                        </div>
                                        <span className="text-[9px] font-mono block font-black text-slate-500">${w.saved}/${w.target}</span>
                                        {w.bonusPaid && (
                                          <span className="text-[7.5px] bg-emerald-100 text-emerald-800 font-bold px-1 rounded-full uppercase leading-none block py-0.5">Paid</span>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>

                              <div className="flex justify-end">
                                <button
                                  type="button"
                                  onClick={handleResetAllowanceCommitment}
                                  className="text-[10px] text-slate-400 hover:text-slate-600 underline font-medium cursor-pointer"
                                >
                                  Cerrar este compromiso de mesada
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {childTab === 'dream' && (
                        <div className="space-y-5 text-left">
                          {!dreamGoal || dreamGoal.status === 'completed' ? (
                            <form
                              onSubmit={(e) => {
                                e.preventDefault();
                                handleProposeDream(proposedDreamTitle, proposedDreamCost, proposedDreamWeeks, proposedActivitiesList);
                              }}
                              className="bg-slate-50 border-[2.5px] border-luk-purple/30 p-5 rounded-2xl text-xs space-y-4"
                            >
                              <div className="flex items-center gap-2 border-b border-slate-200 pb-2.5">
                                <Gift className="w-5 h-5 text-luk-purple" />
                                <div>
                                  <h3 className="font-bold text-luk-purple text-sm">Define tu Meta de Sueño o Regalo</h3>
                                  <p className="text-[10px] text-slate-500">¿Qué regalo deseas? ¡Comprométete a cumplir tareas para ganarlo!</p>
                                </div>
                              </div>

                              <div className="space-y-3">
                                <div>
                                  <label className="block text-slate-600 mb-1 font-bold">1. ¿Cuál es tu sueño o regalo? (Título)</label>
                                  <input
                                    type="text"
                                    value={proposedDreamTitle}
                                    onChange={(e) => setProposedDreamTitle(e.target.value)}
                                    placeholder="Ej: Bicicleta de paseo, Consola de videojuegos, Lego gigante..."
                                    className="w-full bg-white border border-slate-300 rounded-lg p-2 font-medium"
                                    required
                                  />
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                  <div>
                                    <label className="block text-slate-600 mb-1 font-bold">2. ¿Cuánto cuesta? ($)</label>
                                    <input
                                      type="number"
                                      min="10"
                                      max="1000"
                                      value={dreamGoal ? dreamGoal.cost : proposedDreamCost}
                                      onChange={(e) => setProposedDreamCost(Number(e.target.value))}
                                      className="w-full bg-white border border-slate-300 rounded-lg p-2 font-mono font-bold text-luk-purple-light"
                                      required
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-slate-600 mb-1 font-bold">3. Plazo estimado (semanas)</label>
                                    <select
                                      value={proposedDreamWeeks}
                                      onChange={(e) => setProposedDreamWeeks(Number(e.target.value))}
                                      className="w-full bg-white border border-slate-300 rounded-lg p-2 font-mono font-bold text-slate-700"
                                    >
                                      {[2, 3, 4, 6, 8, 12].map(w => (
                                        <option key={w} value={w}>{w} Semanas</option>
                                      ))}
                                    </select>
                                  </div>
                                </div>

                                <div>
                                  <label className="block text-slate-600 mb-1 font-bold">4. Actividades / Tareas que te comprometes a hacer:</label>
                                  <div className="space-y-2">
                                    {proposedActivitiesList.map((act, i) => (
                                      <div key={i} className="flex gap-2 items-center">
                                        <span className="w-5 h-5 bg-luk-purple/10 text-luk-purple rounded-full flex items-center justify-center font-bold font-mono text-[10px] shrink-0">
                                          {i + 1}
                                        </span>
                                        <span className="flex-1 bg-white border border-slate-200 px-2.5 py-1.5 rounded-lg text-[10.5px] font-medium text-slate-700">{act}</span>
                                        <button
                                          type="button"
                                          onClick={() => setProposedActivitiesList(prev => prev.filter((_, idx) => idx !== i))}
                                          className="text-slate-400 hover:text-red-500 cursor-pointer p-1"
                                          title="Eliminar tarea"
                                        >
                                          <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                    ))}
                                    
                                    <div className="flex gap-2 pt-1">
                                      <input
                                        type="text"
                                        placeholder="Agregar otra tarea que te comprometas a realizar..."
                                        value={newActivityInput}
                                        onChange={(e) => setNewActivityInput(e.target.value)}
                                        className="flex-1 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-[10.5px] font-medium"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => {
                                          if (!newActivityInput.trim()) return;
                                          setProposedActivitiesList([...proposedActivitiesList, newActivityInput.trim()]);
                                          setNewActivityInput('');
                                        }}
                                        className="px-3 bg-luk-purple text-white rounded-lg font-bold text-xs hover:bg-luk-purple-light cursor-pointer"
                                      >
                                        Añadir
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <button
                                type="submit"
                                disabled={proposedActivitiesList.length === 0 || !proposedDreamTitle.trim()}
                                className="w-full py-2.5 bg-luk-purple hover:bg-luk-purple-light disabled:bg-slate-300 text-white rounded-xl font-bold transition-all shadow-md active:scale-95 cursor-pointer text-xs uppercase tracking-wider mt-2"
                              >
                                🤝 Hacer Trato de Sueño con Papá
                              </button>
                            </form>
                          ) : dreamGoal.status === 'pending_approval' ? (
                            <div className="bg-amber-50/70 border-2 border-dashed border-amber-300 p-6 rounded-2xl text-center space-y-4">
                              <div className="w-12 h-12 bg-amber-100 border border-amber-300 rounded-full flex items-center justify-center mx-auto text-xl">
                                🌟
                              </div>
                              <div>
                                <h3 className="font-bold text-amber-800 text-sm">Propuesta de Sueño Enviada</h3>
                                <p className="text-slate-600 text-[11px] mt-1 max-w-sm mx-auto">
                                  Quieres ganar <strong className="text-luk-purple">{dreamGoal.title}</strong> (con valor de <strong className="text-luk-purple font-mono">${dreamGoal.cost}</strong>) en <strong className="text-luk-purple font-mono">{dreamGoal.timeframeWeeks} semanas</strong>.
                                </p>
                              </div>
                              <div className="bg-white border border-slate-200 p-3.5 rounded-xl text-left text-[11px] space-y-1">
                                <span className="text-[10px] text-slate-400 block font-bold uppercase font-mono">Tareas propuestas:</span>
                                {dreamGoal.activities.map((act, idx) => (
                                  <div key={act.id} className="flex gap-1.5 items-center font-medium text-slate-700">
                                    <span>📌</span>
                                    <span>{act.title}</span>
                                  </div>
                                ))}
                              </div>
                              <div className="bg-white/80 border border-amber-200 px-4 py-2.5 rounded-xl text-[10.5px] text-amber-800 font-bold inline-block animate-pulse">
                                🔒 Esperando que papá revise y apruebe en su panel
                              </div>
                              <div>
                                <button
                                  type="button"
                                  onClick={handleResetDreamGoal}
                                  className="text-xs text-slate-400 hover:text-slate-600 underline font-medium cursor-pointer"
                                >
                                  Cancelar y proponer otro sueño
                                </button>
                              </div>
                            </div>
                          ) : (
                            // Dream goal is ACTIVE
                            <div className="space-y-4">
                              <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white p-5 rounded-2xl space-y-3 shadow-sm relative overflow-hidden">
                                <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/5 rounded-full pointer-events-none" />
                                <div className="flex justify-between items-center">
                                  <span className="text-[10px] bg-white text-emerald-800 font-mono font-black px-2.5 py-0.5 rounded-full uppercase">
                                    Sueño en Marcha 🌟
                                  </span>
                                  <span className="text-xs font-mono font-bold text-emerald-100">Meta: ${dreamGoal.cost}</span>
                                </div>
                                <h3 className="font-display font-black text-base">{dreamGoal.title}</h3>

                                {/* Overall dream activities completion bar */}
                                <div className="space-y-1">
                                  <div className="flex justify-between text-[10px] font-bold text-emerald-100">
                                    <span>PROGRESO DE LAS TAREAS</span>
                                    <span>
                                      {Math.round((dreamGoal.activities.filter(a => a.status === 'approved').length / dreamGoal.activities.length) * 100)}%
                                    </span>
                                  </div>
                                  <div className="w-full bg-white/20 h-2.5 rounded-full overflow-hidden">
                                    <div 
                                      className="bg-white h-full rounded-full transition-all duration-500" 
                                      style={{ width: `${(dreamGoal.activities.filter(a => a.status === 'approved').length / dreamGoal.activities.length) * 100}%` }}
                                    />
                                  </div>
                                </div>
                              </div>

                              {/* Activities Checklist */}
                              <div className="space-y-3">
                                <h4 className="text-xs font-bold text-luk-purple font-mono uppercase tracking-wider flex items-center justify-between">
                                  <span>Mis Compromisos de Actividades:</span>
                                  <span className="text-[9.5px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md font-sans">
                                    Plazo: {dreamGoal.timeframeWeeks} semanas
                                  </span>
                                </h4>

                                <div className="space-y-2">
                                  {dreamGoal.activities.map(act => (
                                    <div
                                      key={act.id}
                                      className={`p-3 rounded-2xl border flex items-center justify-between text-xs transition-all ${
                                        act.status === 'approved'
                                          ? 'bg-slate-50 border-slate-200/50 text-slate-400 opacity-70'
                                          : 'bg-white border-slate-200'
                                      }`}
                                    >
                                      <div className="flex gap-2 items-center">
                                        <div className="text-base shrink-0">
                                          {act.status === 'approved' ? '✅' : act.status === 'completed' ? '⏳' : '📌'}
                                        </div>
                                        <span className={`font-semibold text-slate-800 ${act.status === 'approved' ? 'line-through' : ''}`}>{act.title}</span>
                                      </div>

                                      <div>
                                        {act.status === 'pending' && (
                                          <button
                                            type="button"
                                            onClick={() => handleCompleteDreamActivity(act.id)}
                                            className="px-2.5 py-1 bg-luk-purple hover:bg-luk-purple-light text-white font-bold rounded-lg text-[10px] cursor-pointer"
                                          >
                                            ¡Hecha!
                                          </button>
                                        )}
                                        {act.status === 'completed' && (
                                          <span className="text-[9px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-bold">
                                            Revisando papá
                                          </span>
                                        )}
                                        {act.status === 'approved' && (
                                          <span className="text-[9px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">
                                            Aprobado
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="flex justify-end pt-2">
                                <button
                                  type="button"
                                  onClick={handleResetDreamGoal}
                                  className="text-[10px] text-slate-400 hover:text-slate-600 underline font-medium cursor-pointer"
                                >
                                  Cancelar este sueño / regalo
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Luky AI Coach - Child educational assistant panel */}
                    <div className="bg-[#EBE9E1]/30 border-2 border-[#DCD9D0]/50 rounded-2xl p-4 mt-5 space-y-4">
                      <div className="flex justify-between items-center">
                        <h4 className="text-xs font-bold text-luk-purple font-mono uppercase tracking-wider flex items-center gap-1.5">
                          <Sparkles className="w-4 h-4 text-luk-green animate-pulse" /> 
                          Luky AI Coach: Preguntas y Consejos
                        </h4>
                        <span className="text-[9px] font-black text-[#FF6B4A] bg-[#FF6B4A]/10 border border-[#FF6B4A]/20 px-2 py-0.5 rounded-full uppercase flex items-center gap-0.5">
                          ⚡ Gemini Activado
                        </span>
                      </div>

                      <div className="space-y-2">
                        <span className="text-[9.5px] font-mono text-slate-400 block font-bold">PREGÚNTALE ALGO A LUKY AL INSTANTE:</span>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            disabled={isAiLoading}
                            onClick={() => handleAskLuky("¿Cómo ahorro para mi juguete más rápido?")}
                            className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-[10px] font-bold py-1.5 px-2.5 rounded-xl hover:border-luk-purple/20 transition-all cursor-pointer shadow-sm active:scale-95"
                          >
                            🚀 ¿Cómo ahorro rápido?
                          </button>
                          <button
                            type="button"
                            disabled={isAiLoading}
                            onClick={() => handleAskLuky(childTab === 'allowance' ? "¿Qué ventajas tiene ahorrar mi mesada semanalmente?" : "¿Cómo me comprometo a cumplir mis tareas de sueños?")}
                            className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-[10px] font-bold py-1.5 px-2.5 rounded-xl hover:border-luk-purple/20 transition-all cursor-pointer shadow-sm active:scale-95"
                          >
                            📊 {childTab === 'allowance' ? 'Ahorrar mesada' : 'Cumplir tareas'}
                          </button>
                          <button
                            type="button"
                            disabled={isAiLoading}
                            onClick={() => handleAskLuky("Dame un consejo secreto para evitar gastos capricho.")}
                            className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-[10px] font-bold py-1.5 px-2.5 rounded-xl hover:border-luk-purple/20 transition-all cursor-pointer shadow-sm active:scale-95"
                          >
                            🤫 Evitar compras capricho
                          </button>
                        </div>
                      </div>

                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          handleAskLuky(chatInput);
                        }}
                        className="flex gap-2"
                      >
                        <input
                          type="text"
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          disabled={isAiLoading}
                          placeholder="Pregúntale a Luky sobre dinero, metas de ahorro o mesadas..."
                          className="flex-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-luk-purple font-medium shadow-sm font-sans"
                          required
                        />
                        <button
                          type="submit"
                          disabled={isAiLoading || !chatInput.trim()}
                          className="bg-luk-purple hover:bg-luk-purple-light disabled:bg-slate-300 text-white font-bold px-4 py-2 rounded-xl transition-all cursor-pointer text-xs shadow-sm flex items-center justify-center gap-1.5 shrink-0"
                        >
                          {isAiLoading ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <>Preguntar</>
                          )}
                        </button>
                      </form>

                      <AnimatePresence>
                        {aiResponse && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="bg-white border border-luk-green/30 p-4 rounded-2xl shadow-sm text-xs relative overflow-hidden text-left"
                          >
                            <div className="absolute top-0 right-0 w-20 h-20 bg-luk-green/5 rounded-bl-full pointer-events-none" />
                            <div className="flex gap-2.5 items-start">
                              <div className="w-7 h-7 bg-luk-green/20 border border-luk-green rounded-full flex items-center justify-center shrink-0 mt-0.5">
                                <span className="text-sm">🙂</span>
                              </div>
                              <div>
                                <span className="text-[10px] font-mono font-bold text-luk-green-hover uppercase block mb-1 text-left">Consejo de Luky AI:</span>
                                <p className="text-slate-700 leading-relaxed font-sans font-medium whitespace-pre-line text-left">
                                  {aiResponse}
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                  </motion.div>
                ) : (
                  // Parent Supervising View
                  <motion.div
                    key="parent-view"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6 flex-1 flex flex-col justify-between"
                  >
                    
                    {/* Sub-navigation tabs for Parent Portal */}
                    <div className="flex border-b border-slate-200 gap-1 text-[11px] font-bold">
                      <button
                        type="button"
                        onClick={() => {
                          setParentTab('chores');
                          setSpeech('¡Aquí apruebas misiones individuales del día y ves el historial general! 📊');
                          setLukyExpression('proud');
                        }}
                        className={`pb-3 px-3 transition-all border-b-[3px] flex items-center gap-1.5 cursor-pointer ${
                          parentTab === 'chores'
                            ? 'border-luk-purple text-luk-purple font-black scale-105'
                            : 'border-transparent text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        <CheckCircle className="w-3.5 h-3.5" />
                        Resumen y Tareas
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setParentTab('allowance');
                          setSpeech('¡Revisa los compromisos de mesada y premia la constancia de tu hijo con bonos! 🤝');
                          setLukyExpression('wink');
                        }}
                        className={`pb-3 px-3 transition-all border-b-[3px] flex items-center gap-1.5 cursor-pointer ${
                          parentTab === 'allowance'
                            ? 'border-luk-purple text-luk-purple font-black scale-105'
                            : 'border-transparent text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        <Wallet className="w-3.5 h-3.5" />
                        Compromisos de Mesada
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setParentTab('dream');
                          setSpeech('¡Supervisa el progreso del gran sueño de tu hijo y aprueba sus tareas pactadas! 🚲🎮');
                          setLukyExpression('happy');
                        }}
                        className={`pb-3 px-3 transition-all border-b-[3px] flex items-center gap-1.5 cursor-pointer ${
                          parentTab === 'dream'
                            ? 'border-luk-purple text-luk-purple font-black scale-105'
                            : 'border-transparent text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        <Gift className="w-3.5 h-3.5" />
                        Progreso de Sueños
                      </button>
                    </div>

                    {/* Tab Contents */}
                    <div className="flex-1">
                      
                      {/* Selector de Hijo a Supervisar (Hijo vs Hija) */}
                      <div className="flex items-center justify-between bg-slate-100 p-2.5 rounded-2xl border border-slate-200 text-left mb-4 shadow-sm">
                        <div>
                          <span className="text-[9px] font-mono block text-slate-400 font-bold uppercase leading-none mb-1">Supervisando a:</span>
                          <span className="text-xs font-black text-luk-purple font-sans flex items-center gap-1.5">
                            {parentSelectedChild === 'hijo' ? '👦 Hijo (Luky)' : '👧 Hija (LUK)'}
                          </span>
                        </div>
                        <div className="flex bg-white p-0.5 rounded-xl border border-slate-250 shadow-sm">
                          <button
                            type="button"
                            onClick={() => {
                              setParentSelectedChild('hijo');
                              setSpeech('¡Cambiamos al perfil de Hijo en tu panel! Aquí ves sus metas y tareas.');
                              setLukyExpression('proud');
                              playWebAudioChime('coin');
                            }}
                            className={`px-3 py-1.5 rounded-lg text-[9.5px] font-extrabold transition-all cursor-pointer ${
                              parentSelectedChild === 'hijo'
                                ? 'bg-luk-green text-luk-purple shadow-sm'
                                : 'text-slate-500 hover:text-slate-700'
                            }`}
                          >
                            👦 Ver Hijo
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setParentSelectedChild('hija');
                              setSpeech('¡Cambiamos al perfil de Hija en tu panel! Aquí ves sus metas y tareas.');
                              setLukyExpression('proud');
                              playWebAudioChime('coin');
                            }}
                            className={`px-3 py-1.5 rounded-lg text-[9.5px] font-extrabold transition-all cursor-pointer ${
                              parentSelectedChild === 'hija'
                                ? 'bg-rose-500 text-white shadow-sm'
                                : 'text-slate-500 hover:text-slate-700'
                            }`}
                          >
                            👧 Ver Hija
                          </button>
                        </div>
                      </div>

                      {parentTab === 'chores' && (
                        <div className="space-y-6">
                          {/* Parent Panel Overview stats */}
                          <div className="bg-[#FAF9FF] border-2 border-luk-purple/20 p-5 rounded-2xl space-y-4">
                            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-luk-purple flex items-center justify-center text-white">
                                  <ShieldCheck className="w-4 h-4" />
                                </div>
                                <div className="text-left">
                                  <h3 className="text-xs font-mono font-bold text-luk-purple uppercase">Panel de Padres LUK</h3>
                                  <span className="text-[10px] text-slate-400">Guía y Control Financiero Familiar</span>
                                </div>
                              </div>
                              <span className="text-xs font-bold font-mono text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full">
                                Enlace Seguro Activo
                              </span>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div className="bg-white p-3 rounded-xl border border-slate-200 text-left">
                                <span className="text-[10px] text-slate-400 block mb-1 font-semibold uppercase font-mono">Fondo Asignado Mensual</span>
                                <div className="flex items-center justify-between">
                                  <span className="font-mono text-base font-bold text-slate-800">${parentAllowance}.00 / mes</span>
                                  <button
                                    type="button"
                                    onClick={() => setParentAllowance(prev => prev + 5)}
                                    className="text-[10px] font-bold text-luk-purple border border-luk-purple/30 px-1.5 py-0.5 rounded-md hover:bg-slate-100 cursor-pointer"
                                  >
                                    + $5
                                  </button>
                                </div>
                              </div>

                              <div className="bg-white p-3 rounded-xl border border-slate-200 text-left">
                                <span className="text-[10px] text-slate-400 block mb-1 font-semibold uppercase font-mono">Moneda total del niño</span>
                                <div>
                                  <span className="font-mono text-base font-black text-luk-purple-dark">${walletBalance}.00</span>
                                  <span className="text-[9px] text-[#FF6B4A] font-bold block">Ahorrado con Luky</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Pending Chores approvals */}
                          <div className="text-left">
                            <div className="flex justify-between items-center mb-3">
                              <h4 className="text-xs font-bold text-luk-purple font-mono uppercase tracking-wider flex items-center gap-1.5">
                                <CheckCircle className="w-4 h-4 text-emerald-500" /> 
                                Tareas por Aprobar y Pagar (Recompensas)
                              </h4>
                              <span className="text-[10px] font-bold text-luk-purple-light bg-luk-purple/5 px-2 py-0.5 rounded-md">
                                Acción Reclamada
                              </span>
                            </div>

                            <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                              {chores.filter(ch => ch.status === 'completed').length === 0 ? (
                                <div className="border-[2px] border-dashed border-slate-200 bg-slate-50/50 p-6 text-center rounded-2xl">
                                  <p className="text-xs text-slate-400 font-semibold">Tus hijos no tienen tareas enviadas por revisar en este momento.</p>
                                  <p className="text-[10px] text-slate-400 mt-1">Completa una tarea en la visual de niño para enviarla aquí.</p>
                                </div>
                              ) : (
                                chores.filter(ch => ch.status === 'completed').map(ch => (
                                  <div key={ch.id} className="p-3.5 bg-amber-50 border border-amber-200 rounded-2xl flex items-center justify-between text-xs">
                                    <div>
                                      <span className="bg-amber-100 text-amber-800 text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase mr-1.5">
                                        Revisar Tarea
                                      </span>
                                      <span className="font-bold text-slate-800">{ch.title}</span>
                                      <p className="text-[10px] text-slate-500 mt-0.5">Monto de la mesada prometido: <strong className="font-mono text-amber-700">${ch.reward}</strong></p>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => handleApproveChore(ch.id, ch.reward, ch.title)}
                                      className="bg-emerald-500 hover:bg-emerald-600 font-black text-white px-3 py-1.5 rounded-xl transition-colors cursor-pointer text-xs"
                                    >
                                      Aprobar y Pagar
                                    </button>
                                  </div>
                                ))
                              )}
                            </div>
                          </div>

                          {/* Shared Ledger (Transaction history) */}
                          <div className="text-left">
                            <h4 className="text-xs font-bold text-luk-purple font-mono uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                              <Plus className="w-4 h-4 text-luk-green" /> 
                              Historial de Movimientos Compartido
                            </h4>
                            <div className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden text-xs max-h-[160px] overflow-y-auto">
                              <table className="w-full text-left">
                                <thead>
                                  <tr className="bg-slate-100 text-slate-400 font-mono text-[10px] font-bold uppercase tracking-wider sticky top-0">
                                    <th className="px-3 py-2">Detalle</th>
                                    <th className="px-3 py-2 text-right">Monto</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {transactions.map(tx => (
                                    <tr key={tx.id} className="border-b border-slate-200 last:border-0 hover:bg-white transition-colors">
                                      <td className="px-3 py-2.5">
                                        <div className="font-semibold text-slate-800">{tx.description}</div>
                                        <div className="text-[10px] text-slate-400 font-mono mt-0.5">{tx.date}</div>
                                      </td>
                                      <td className="px-3 py-2.5 text-right font-mono font-bold">
                                        {tx.type === 'withdrawal' ? (
                                          <span className="text-[#FF6B4A] flex items-center justify-end gap-0.5 text-xs">
                                            <ArrowDownRight className="w-3.5 h-3.5 shrink-0" />
                                            -${tx.amount}.00
                                          </span>
                                        ) : (
                                          <span className="text-emerald-500 flex items-center justify-end gap-0.5 text-xs">
                                            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                                            +${tx.amount}.00
                                          </span>
                                        )}
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>
                      )}

                      {parentTab === 'allowance' && (
                        <div className="space-y-5 text-left">
                          {!allowanceCommitment ? (
                            <div className="border-[2px] border-dashed border-slate-200 bg-slate-50/50 p-8 text-center rounded-2xl">
                              <p className="text-xs text-slate-400 font-semibold">No hay propuestas de ahorro de mesada activas.</p>
                              <p className="text-[10px] text-slate-400 mt-1">Dile a tu hijo que cree un "Compromiso de Mesada" en su pestaña para comenzar el trato.</p>
                            </div>
                          ) : allowanceCommitment.status === 'pending_approval' ? (
                            <div className="bg-[#FAF9FF] border-2 border-luk-purple p-5 rounded-2xl space-y-4">
                              <div className="flex items-center gap-2 border-b border-slate-200 pb-2.5">
                                <Wallet className="w-5 h-5 text-luk-purple" />
                                <div>
                                  <h3 className="font-bold text-luk-purple text-sm">Pactar Contrato de Mesada de tu Hijo</h3>
                                  <p className="text-[10px] text-slate-500">Tu hijo quiere comprometerse a ahorrar y te solicita un bono por constancia.</p>
                                </div>
                              </div>

                              <div className="bg-white border border-slate-200 p-4 rounded-xl space-y-2 text-xs">
                                <p className="font-semibold text-slate-700">Detalles de la propuesta:</p>
                                <div className="grid grid-cols-2 gap-2 text-[11px] font-medium text-slate-600">
                                  <div>📌 Ahorro Semanal Comprometido:</div>
                                  <div className="font-mono font-bold text-luk-purple-dark">${allowanceCommitment.weeklySavingTarget}</div>
                                  <div>⏰ Duración del Trato:</div>
                                  <div className="font-mono font-bold text-slate-700">{allowanceCommitment.durationWeeks} semanas</div>
                                </div>
                              </div>

                              <div className="space-y-2">
                                <label className="block text-[11px] text-slate-600 font-bold uppercase tracking-wide">Pactar el Bono Semanal Adicional:</label>
                                <div className="flex gap-2">
                                  {[20, 30].map(val => (
                                    <button
                                      type="button"
                                      key={val}
                                      onClick={() => setParentProposedBonus(val)}
                                      className={`flex-1 py-2 font-mono font-black border-2 rounded-xl text-xs cursor-pointer transition-all ${
                                        parentProposedBonus === val
                                          ? 'bg-luk-purple text-white border-luk-purple shadow-sm'
                                          : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-600'
                                      }`}
                                    >
                                      Bono +${val}
                                    </button>
                                  ))}
                                  
                                  {/* Custom input */}
                                  <div className="flex-1 flex bg-white border border-slate-200 rounded-xl overflow-hidden font-mono text-xs">
                                    <span className="bg-slate-100 border-r border-slate-200 px-2.5 flex items-center justify-center font-bold text-slate-500">$</span>
                                    <input
                                      type="number"
                                      min="5"
                                      max="200"
                                      value={parentProposedBonus}
                                      onChange={(e) => setParentProposedBonus(Number(e.target.value))}
                                      placeholder="Otro"
                                      className="w-full px-2 font-bold text-slate-700 focus:outline-none"
                                    />
                                  </div>
                                </div>
                                <p className="text-[10px] text-slate-400 mt-1">Este bono se pagará solo si tu hijo logra ahorrar los ${allowanceCommitment.weeklySavingTarget} pactados cada semana.</p>
                              </div>

                              <button
                                type="button"
                                onClick={() => handleApproveAllowance(parentProposedBonus)}
                                className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold transition-all shadow-md active:scale-95 cursor-pointer text-xs"
                              >
                                ✅ Pactar Bono y Aprobar Compromiso
                              </button>
                            </div>
                          ) : (
                            // ACTIVE/COMPLETED Commitment review
                            <div className="space-y-4">
                              <div className="bg-[#FAF9FF] border border-luk-purple/20 p-5 rounded-2xl space-y-4">
                                <div className="flex justify-between items-center border-b border-slate-200 pb-2.5">
                                  <div>
                                    <h3 className="font-bold text-luk-purple text-sm">Monitorear Reto de Mesada</h3>
                                    <span className="text-[10px] text-slate-400">Trato: Ahorrar ${allowanceCommitment.weeklySavingTarget}/semana por {allowanceCommitment.durationWeeks} semanas</span>
                                  </div>
                                  <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full ${
                                    allowanceCommitment.status === 'completed' 
                                      ? 'bg-emerald-100 text-emerald-800' 
                                      : 'bg-luk-purple/10 text-luk-purple'
                                  }`}>
                                    {allowanceCommitment.status === 'completed' ? '🏆 Cumplido' : `Semana ${allowanceCommitment.currentWeek} de ${allowanceCommitment.durationWeeks}`}
                                  </span>
                                </div>

                                <div className="space-y-1">
                                  <span className="text-[10px] text-slate-400 block font-bold uppercase font-mono">Ahorro de la semana actual:</span>
                                  <div className="flex justify-between items-baseline">
                                    <div className="flex items-baseline gap-1.5">
                                      <span className="font-mono text-xl font-black text-luk-purple">${allowanceCommitment.weeklySavedAmount}</span>
                                      <span className="text-slate-400 text-xs font-semibold">/ de ${allowanceCommitment.weeklySavingTarget} requeridos</span>
                                    </div>
                                    <span className="text-xs font-mono font-bold text-slate-500">
                                      Bono pactado: <strong className="text-emerald-600">${allowanceCommitment.parentBonus} semanales</strong>
                                    </span>
                                  </div>

                                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                                    <div 
                                      className="bg-luk-purple h-full rounded-full transition-all" 
                                      style={{ width: `${Math.min((allowanceCommitment.weeklySavedAmount / allowanceCommitment.weeklySavingTarget) * 100, 100)}%` }}
                                    />
                                  </div>
                                </div>

                                {/* Bonus payout triggers */}
                                {allowanceCommitment.status === 'active' && (
                                  <div>
                                    {allowanceCommitment.weeklySavedAmount >= allowanceCommitment.weeklySavingTarget ? (
                                      <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl space-y-3">
                                        <p className="text-[11px] font-bold text-emerald-800 leading-relaxed">
                                          🎉 ¡Felicidades! Tu hijo completó con éxito su compromiso de ahorro semanal de <strong>${allowanceCommitment.weeklySavingTarget}</strong> para la Semana {allowanceCommitment.currentWeek}.
                                        </p>
                                        <button
                                          type="button"
                                          onClick={handlePayWeeklyAllowanceBonus}
                                          className="w-full py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-lg text-xs cursor-pointer shadow-sm active:scale-95 animate-bounce"
                                        >
                                          🎁 Pagar Bono Semanal de $`{allowanceCommitment.parentBonus}`
                                        </button>
                                      </div>
                                    ) : (
                                      <div className="bg-slate-100 border border-slate-200 p-3.5 rounded-xl text-[11px] text-slate-500 font-medium">
                                        ⏳ El niño aún está juntando monedas para la meta semanal. Le faltan <strong>${allowanceCommitment.weeklySavingTarget - allowanceCommitment.weeklySavedAmount}</strong>. ¡Anímalo a completar misiones o depositar de su saldo!
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>

                              {/* Timeline history overview */}
                              <div>
                                <h4 className="text-xs font-bold text-luk-purple font-mono uppercase tracking-wider mb-2.5 text-left">
                                  Historial de Desempeño Familiar
                                </h4>
                                <div className="grid grid-cols-4 gap-2">
                                  {allowanceCommitment.weeksHistory.map(w => (
                                    <div
                                      key={w.weekNumber}
                                      className={`p-2.5 rounded-xl border text-center text-xs space-y-1 ${
                                        w.bonusPaid
                                          ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                                          : w.saved >= w.target
                                          ? 'border-amber-200 bg-amber-50 text-amber-800'
                                          : 'border-slate-200 bg-slate-50 text-slate-400'
                                      }`}
                                    >
                                      <span className="text-[10px] font-bold block">Semana {w.weekNumber}</span>
                                      <div className="text-sm font-black">
                                        {w.bonusPaid ? '🎁 Pagado' : w.saved >= w.target ? '✅ Ahorrado' : '⏳ Pendiente'}
                                      </div>
                                      <span className="text-[9px] font-mono block font-bold">${w.saved}/${w.target}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="flex justify-end">
                                <button
                                  type="button"
                                  onClick={handleResetAllowanceCommitment}
                                  className="text-[10px] text-red-500 hover:text-red-600 underline font-semibold cursor-pointer"
                                >
                                  Reiniciar y cancelar compromiso de mesada
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {parentTab === 'dream' && (
                        <div className="space-y-5 text-left">
                          {!dreamGoal ? (
                            <div className="border-[2px] border-dashed border-slate-200 bg-slate-50/50 p-8 text-center rounded-2xl">
                              <p className="text-xs text-slate-400 font-semibold">No hay metas de sueños propuestas por supervisar en este momento.</p>
                              <p className="text-[10px] text-slate-400 mt-1">Dile a tu hijo que configure su "Meta de Regalo o Sueño" con tareas en su panel.</p>
                            </div>
                          ) : dreamGoal.status === 'pending_approval' ? (
                            <div className="bg-[#FAF9FF] border-2 border-luk-purple p-5 rounded-2xl space-y-4">
                              <div className="flex items-center gap-2 border-b border-slate-200 pb-2.5">
                                <Gift className="w-5 h-5 text-luk-purple animate-pulse" />
                                <div>
                                  <h3 className="font-bold text-luk-purple text-sm">Aprobar Trato de Sueño o Regalo</h3>
                                  <p className="text-[10px] text-slate-500">Tu hijo propone ganar un premio a cambio de cumplir tareas educativas.</p>
                                </div>
                              </div>

                              <div className="bg-white border border-slate-200 p-4 rounded-xl space-y-3 text-xs">
                                <div>
                                  <span className="text-[10px] text-slate-400 block font-bold uppercase font-mono">Regalo deseado:</span>
                                  <p className="font-display font-black text-sm text-luk-purple">{dreamGoal.title}</p>
                                </div>

                                <div className="grid grid-cols-2 gap-2 text-[11px] font-medium text-slate-600">
                                  <div>💰 Valor / Recompensa Final:</div>
                                  <div className="font-mono font-bold text-luk-purple-dark">${dreamGoal.cost}</div>
                                  <div>⏰ Plazo Comprometido:</div>
                                  <div className="font-mono font-bold text-slate-700">{dreamGoal.timeframeWeeks} semanas</div>
                                </div>

                                <div className="border-t border-slate-100 pt-2.5 space-y-1.5">
                                  <span className="text-[10px] text-slate-400 block font-bold uppercase font-mono">Tareas que se compromete a realizar:</span>
                                  {dreamGoal.activities.map((act, i) => (
                                    <div key={act.id} className="flex gap-2 items-center text-[11px] font-semibold text-slate-700">
                                      <span className="w-4 h-4 bg-luk-purple/10 text-luk-purple rounded-full flex items-center justify-center font-mono text-[9px] shrink-0 font-bold">{i+1}</span>
                                      <span>{act.title}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="flex gap-3">
                                <button
                                  type="button"
                                  onClick={handleResetDreamGoal}
                                  className="flex-1 py-2.5 border border-slate-300 hover:bg-slate-50 text-slate-600 rounded-xl font-bold transition-all text-xs cursor-pointer"
                                >
                                  Rechazar / Ajustar
                                </button>
                                <button
                                  type="button"
                                  onClick={handleApproveDream}
                                  className="flex-1 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-black transition-all shadow-md active:scale-95 text-xs cursor-pointer"
                                >
                                  Aprobar e Iniciar Trato
                                </button>
                              </div>
                            </div>
                          ) : (
                            // Dream is ACTIVE/COMPLETED Review
                            <div className="space-y-4">
                              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 p-5 rounded-2xl space-y-3 relative overflow-hidden">
                                <div className="flex justify-between items-center text-xs">
                                  <span className="text-[10px] bg-emerald-600 text-white font-mono font-black px-2.5 py-0.5 rounded-full uppercase">
                                    Supervisando Sueño Activo 🌟
                                  </span>
                                  <span className="font-mono text-emerald-800 font-bold">Plazo: {dreamGoal.timeframeWeeks} semanas</span>
                                </div>

                                <div className="space-y-1">
                                  <span className="text-[10px] text-slate-400 block font-bold uppercase font-mono">Premio / Recompensa final pactada:</span>
                                  <h3 className="font-display font-black text-sm text-slate-800">{dreamGoal.title} (${dreamGoal.cost})</h3>
                                </div>

                                <div className="space-y-1 pt-1.5">
                                  <div className="flex justify-between text-[10px] font-bold text-slate-500">
                                    <span>PROGRESO DE LAS ACTIVIDADES</span>
                                    <span>
                                      {Math.round((dreamGoal.activities.filter(a => a.status === 'approved').length / dreamGoal.activities.length) * 100)}%
                                    </span>
                                  </div>
                                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                                    <div 
                                      className="bg-emerald-500 h-full rounded-full transition-all duration-500" 
                                      style={{ width: `${(dreamGoal.activities.filter(a => a.status === 'approved').length / dreamGoal.activities.length) * 100}%` }}
                                    />
                                  </div>
                                </div>
                              </div>

                              {/* Review activities list */}
                              <div className="space-y-3">
                                <h4 className="text-xs font-bold text-luk-purple font-mono uppercase tracking-wider">
                                  Revisar Actividades del Trato
                                </h4>

                                <div className="space-y-2">
                                  {dreamGoal.activities.map(act => (
                                    <div
                                      key={act.id}
                                      className={`p-3 rounded-xl border flex items-center justify-between text-xs transition-all ${
                                        act.status === 'approved'
                                          ? 'bg-slate-50/50 border-slate-200/50 text-slate-400 opacity-60'
                                          : act.status === 'completed'
                                          ? 'bg-amber-50 border-amber-200 text-amber-800 ring-2 ring-amber-300/30'
                                          : 'bg-white border-slate-200 text-slate-600'
                                      }`}
                                    >
                                      <div>
                                        <div className="flex items-center gap-1.5 font-semibold text-slate-800">
                                          <span>{act.status === 'approved' ? '✅' : act.status === 'completed' ? '⏰' : '⏳'}</span>
                                          <span>{act.title}</span>
                                        </div>
                                        <p className="text-[9.5px] text-slate-400 mt-0.5">
                                          {act.status === 'approved' 
                                            ? 'Aprobada y contabilizada' 
                                            : act.status === 'completed' 
                                            ? '¡Tu hijo la marcó como lista! Requiere tu aprobación' 
                                            : 'El niño aún está trabajando en esta tarea'}
                                        </p>
                                      </div>

                                      <div>
                                        {act.status === 'completed' && (
                                          <button
                                            type="button"
                                            onClick={() => handleParentApproveDreamActivity(act.id)}
                                            className="px-3 py-1 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-lg text-[10px] cursor-pointer shadow-sm active:scale-95"
                                          >
                                            Aprobar
                                          </button>
                                        )}
                                        {act.status === 'approved' && (
                                          <span className="text-[9px] text-emerald-700 bg-emerald-100 font-bold px-1.5 rounded-full uppercase leading-none py-0.5 font-mono">OK</span>
                                        )}
                                        {act.status === 'pending' && (
                                          <span className="text-[9.5px] text-slate-400 font-mono italic">Working</span>
                                        )}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="flex justify-end pt-2">
                                <button
                                  type="button"
                                  onClick={handleResetDreamGoal}
                                  className="text-[10px] text-red-500 hover:text-red-600 underline font-semibold cursor-pointer"
                                >
                                  Reiniciar y cancelar este sueño de raíz
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Luky AI Parent Coach advice section */}
                    <div className="bg-[#FAF9FF] border-2 border-luk-purple/20 p-5 rounded-2xl space-y-4 mt-5">
                      <div className="flex justify-between items-center">
                        <h4 className="text-xs font-bold text-luk-purple font-mono uppercase tracking-wider flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4 text-emerald-500 animate-pulse" /> 
                          Luky AI Parent Coach: Consejos de Crianza
                        </h4>
                        <span className="text-[9px] font-black text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded-full uppercase flex items-center gap-0.5">
                          ⚡ Gemini Activado
                        </span>
                      </div>

                      <div className="space-y-2 text-left">
                        <span className="text-[9.5px] font-mono text-slate-400 block font-bold">PREGÚNTALE A LUKY UN TIP DE EDUCACIÓN FINANCIERA:</span>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            disabled={isAiLoading}
                            onClick={() => handleAskLuky("¿Cómo le enseño a mi hijo el valor de la constancia en el ahorro?")}
                            className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-[10px] font-bold py-1.5 px-2.5 rounded-xl hover:border-luk-purple/20 transition-all cursor-pointer shadow-sm active:scale-95"
                          >
                            🤝 Enseñar constancia
                          </button>
                          <button
                            type="button"
                            disabled={isAiLoading}
                            onClick={() => handleAskLuky("¿Cuál es el monto de mesada sugerido según la edad de mi hijo?")}
                            className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-[10px] font-bold py-1.5 px-2.5 rounded-xl hover:border-luk-purple/20 transition-all cursor-pointer shadow-sm active:scale-95"
                          >
                            💵 Mesada por edad
                          </button>
                          <button
                            type="button"
                            disabled={isAiLoading}
                            onClick={() => handleAskLuky("¿Cómo hablar de finanzas familiares con los niños de forma natural?")}
                            className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-[10px] font-bold py-1.5 px-2.5 rounded-xl hover:border-luk-purple/20 transition-all cursor-pointer shadow-sm active:scale-95"
                          >
                            ❤️ Dinero en familia
                          </button>
                        </div>
                      </div>

                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          handleAskLuky(chatInput);
                        }}
                        className="flex gap-2"
                      >
                        <input
                          type="text"
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          disabled={isAiLoading}
                          placeholder="Pregúntale a Luky cómo educar a tus hijos financieramente..."
                          className="flex-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-luk-purple font-medium shadow-sm"
                          required
                        />
                        <button
                          type="submit"
                          disabled={isAiLoading || !chatInput.trim()}
                          className="bg-luk-purple hover:bg-luk-purple-light disabled:bg-slate-300 text-white font-bold px-4 py-2 rounded-xl transition-all cursor-pointer text-xs shadow-sm flex items-center justify-center gap-1.5 shrink-0"
                        >
                          {isAiLoading ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <>Preguntar</>
                          )}
                        </button>
                      </form>

                      <AnimatePresence>
                        {aiResponse && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white border border-emerald-500/20 p-4 rounded-2xl shadow-sm text-xs relative overflow-hidden"
                          >
                            <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/5 rounded-bl-full pointer-events-none" />
                            <div className="flex gap-2.5 items-start">
                              <div className="w-7 h-7 bg-emerald-100 border border-emerald-300 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                                <span className="text-sm">😎</span>
                              </div>
                              <div>
                                <span className="text-[10px] font-mono font-bold text-emerald-600 uppercase block mb-1 text-left">Consejo de Luky para Papás:</span>
                                <p className="text-slate-700 leading-relaxed font-sans font-medium whitespace-pre-line text-left">
                                  {aiResponse}
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
