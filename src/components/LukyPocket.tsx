/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { LukyExpression } from '../types';

interface LukyPocketProps {
  expression: LukyExpression;
  className?: string;
  isFloating?: boolean;
  coinAnimated?: boolean;
  onCoinAnimationComplete?: () => void;
  scale?: number;
  speechBubble?: string;
  role?: 'papa' | 'mama' | 'hijo' | 'hija';
}

export default function LukyPocket({
  expression,
  className = '',
  isFloating = true,
  coinAnimated = false,
  onCoinAnimationComplete,
  scale = 1,
  speechBubble,
  role = 'hijo',
}: LukyPocketProps) {
  
  // Dynamic path to the 3D clay-rendered expression asset
  const prefix = role === 'hijo' ? 'luk' : role === 'papa' ? 'father' : role === 'mama' ? 'mother' : 'daughter';
  const imageSrc = `/images/${prefix}_${expression}.png`;

  // Animation variant for floating motion
  const floatTransition = isFloating
    ? {
        animate: {
          y: [0, -10, 0],
        },
        transition: {
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        },
      }
    : {};

  return (
    <div className={`relative flex flex-col items-center select-none ${className}`} style={{ transform: `scale(${scale})` }}>
      {/* Speech bubble trigger */}
      {speechBubble && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 15 }}
          className="absolute -top-16 bg-white border-2 border-luk-purple px-4 py-2 rounded-2xl shadow-xl text-sm font-semibold text-luk-purple z-40 max-w-[200px] text-center"
        >
          {speechBubble}
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-x-8 border-x-transparent border-t-8 border-t-white" />
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-x-[10px] border-x-transparent border-t-[10px] border-t-luk-purple -z-10 mt-[1px]" />
        </motion.div>
      )}

      {/* Main Pocket Character */}
      <motion.div {...floatTransition} className="relative w-[210px] h-[250px]">
        {/* Animated coin overlay for saving simulator (runs in front of the image) */}
        {coinAnimated && (
          <div className="absolute top-[-30px] left-1/2 -translate-x-1/2 w-[60px] h-[60px] overflow-visible pointer-events-none z-20">
            <motion.div
              initial={{ y: -40, scale: 0.3, opacity: 0 }}
              animate={{ y: 60, scale: 0.8, opacity: [1, 1, 0] }}
              transition={{ duration: 0.9, ease: 'easeIn' }}
              onAnimationComplete={onCoinAnimationComplete}
              className="w-12 h-12 bg-gradient-to-tr from-amber-300 via-amber-100 to-yellow-400 rounded-full border-2 border-luk-purple shadow-md flex items-center justify-center font-black text-luk-purple text-lg"
            >
              S
            </motion.div>
          </div>
        )}

        {/* High fidelity 3D mascot image representing the selected expression */}
        <motion.img
          src={imageSrc}
          alt={`Luky expression: ${expression}`}
          className="w-full h-full object-contain"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          key={expression} // Triggers smooth fade animation on expression change
        />
      </motion.div>
    </div>
  );
}
