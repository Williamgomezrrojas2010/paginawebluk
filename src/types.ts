/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type LukyExpression =
  | 'neutral'
  | 'angry'
  | 'happy'
  | 'heart-eyes'
  | 'wink'
  | 'proud'
  | 'sad'
  | 'surprised'
  | 'excited';

export type FamilyProfileRole = 'papa' | 'mama' | 'hijo' | 'hija';

export interface FamilyProfile {
  role: FamilyProfileRole;
  name: string;
  avatar: string;
  theme: {
    bg: string;
    cardBg: string;
    text: string;
    border: string;
    accent: string;
    btn: string;
    shadow: string;
    gradient: string;
  };
}

export interface Chore {
  id: string;
  title: string;
  reward: number;
  status: 'pending' | 'completed' | 'approved';
  category: 'cleaning' | 'studying' | 'helping' | 'behavior';
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'chore_reward';
  amount: number;
  description: string;
  date: string;
}

export interface SavingGoal {
  title: string;
  target: number;
  current: number;
  icon: string;
}

export interface AllowanceCommitment {
  weeklySavingTarget: number;
  durationWeeks: number;
  currentWeek: number;
  weeklySavedAmount: number;
  parentBonus: number;
  status: 'pending_approval' | 'active' | 'completed';
  weeksHistory: {
    weekNumber: number;
    saved: number;
    target: number;
    bonusPaid: boolean;
  }[];
}

export interface DreamActivityDay {
  dayName: 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado' | 'Domingo';
  status: 'pending' | 'completed' | 'approved' | 'failed';
}

export interface DreamActivity {
  id: string;
  title: string;
  days: DreamActivityDay[];
}

export interface DreamGoalDetail {
  id: string;
  title: string;
  cost: number;
  timeframeWeeks: number;
  currentWeek: number;
  activities: DreamActivity[];
  status: 'pending_approval' | 'active' | 'completed';
}

