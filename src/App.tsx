/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import FriendSection from './components/FriendSection';
import SaveSimulator from './components/SaveSimulator';
import ExpenseControl from './components/ExpenseControl';
import FinanceCalculator from './components/FinanceCalculator';
import Mission from './components/Mission';
import Footer from './components/Footer';
import { FamilyProfileRole } from './types';

export default function App() {
  const [activeProfile, setActiveProfile] = useState<FamilyProfileRole>('hijo');
  const [parentSelectedChild, setParentSelectedChild] = useState<'hijo' | 'hija'>('hijo');

  return (
    <div className="relative min-h-screen bg-slate-50 overflow-x-hidden selection:bg-luk-green selection:text-luk-purple">
      {/* Dynamic top-edge layout banner */}
      <div className="h-1.5 w-full bg-gradient-to-r from-luk-purple via-luk-green to-luk-purple-light fixed top-0 left-0 right-0 z-50" />
      
      {/* Brand Top header anchor navigation */}
      <Header />
      
      {/* Scrollable sections */}
      <main className="relative">
        <Hero />
        <Features />
        <FriendSection />
        <SaveSimulator 
          activeProfile={activeProfile} 
          setActiveProfile={setActiveProfile}
          parentSelectedChild={parentSelectedChild}
          setParentSelectedChild={setParentSelectedChild}
        />
        <ExpenseControl 
          activeProfile={activeProfile} 
          setActiveProfile={setActiveProfile}
          parentSelectedChild={parentSelectedChild}
        />
        <FinanceCalculator />
        <Mission />
      </main>

      {/* Brand Footer */}
      <Footer />
    </div>
  );
}
