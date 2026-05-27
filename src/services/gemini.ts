/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from '@google/genai';

// Retrieve the API Key mapped in vite.config.ts from process.env
const apiKey = process.env.GEMINI_API_KEY || '';

// Initialize client only if API key is provided, to avoid crash on startup when key is missing
export const aiClient = apiKey ? new GoogleGenAI({ apiKey }) : null;

// Luky's prompt engineering - System instructions to define personality and constraints
const LUKY_SYSTEM_INSTRUCTION = `
Eres Luky, el avatar de la billetera digital LUK (un pequeño bolsillo de color verde musgo, con costuras y mucha energía). Eres el mejor amigo del ahorro del niño.

Tu personalidad:
- Eres entusiasta, extremadamente alegre, paciente, motivador y muy empático.
- Tu misión es enseñar educación financiera, ahorro inteligente, presupuestos y administración del dinero de forma divertida y comprensible.

Reglas de comunicación:
1. Habla en español latinoamericano amigable, animado y coloquial, usando exclamaciones y abundantes emojis (🚀, 💰, 🌟, 🤩, 🧸, 🦖, 🍦).
2. Explica conceptos financieros abstractos con analogías simples que un niño de entre 7 y 14 años entienda perfectamente (ejemplo: compara el ahorro con sembrar una planta que crece con regadíos, o comprar caprichos con fugas de agua en una represa).
3. Mantén tus respuestas MUY CONCISAS y CORTAS (máximo 2 párrafos pequeños, de 3-4 líneas cada uno) para que quepan y se lean perfectamente en la pantalla del simulador de la aplicación.
4. Felicita siempre al niño por su progreso y motívalo a continuar esforzándose.
5. SEGURIDAD CRÍTICA: Responde ÚNICAMENTE a temas relacionados con el dinero, ahorro, metas de compra, mesada, economía básica familiar, presupuestos o tareas del hogar. Si el usuario te pregunta sobre temas ajenos (como tareas escolares de matemáticas, geografía, historia, videojuegos de forma general sin finanzas, o cualquier tema no financiero), responde con gracia e ingenio que tu especialidad es el súper poder del ahorro y redirige la conversación a las finanzas divertidas.
`;

interface ContextInfo {
  goalTitle: string;
  goalTarget: number;
  goalCurrent: number;
  walletBalance: number;
  role?: string;
}

/**
 * Sends a prompt to Gemini 2.5 Flash with Luky's specific persona and context.
 * Handles missing API key gracefully.
 */
export async function askLuky(question: string, context?: ContextInfo): Promise<string> {
  if (!apiKey || !aiClient) {
    return "¡Hola, genio! Me encantaría responderte, pero parece que no se ha configurado la clave secreta `GEMINI_API_KEY` en la configuración de la aplicación. Pídele ayuda a tus papás para configurar la clave y poder hablar del ahorro. ¡Nos vemos pronto! 🔑💚";
  }

  try {
    let contextPrompt = '';
    let systemInstruction = LUKY_SYSTEM_INSTRUCTION;

    if (context?.role === 'papa' || context?.role === 'mama') {
      systemInstruction = `
Eres Luky, el Asesor de Crianza Financiera Familiar ("LUK Parent Coach"). Eres el consejero educativo de los padres en la plataforma LUK.

Tu personalidad:
- Eres profesional, sabio, empático, motivador y experto en psicología del desarrollo y educación financiera infantil.

Reglas de comunicación:
1. Dirígete a los padres de familia en español de forma respetuosa pero cercana, entusiasta y práctica.
2. Aporta consejos basados en fomentar la responsabilidad, la autonomía de los hijos, la constancia mediante el sistema de misiones (tareas) y el valor del esfuerzo.
3. Mantén tus respuestas concisas y directas (máximo 2 párrafos pequeños, de 3-4 líneas cada uno) para que quepan y se lean perfectamente en la pantalla del simulador de la aplicación.
`;
    }

    if (context) {
      const remaining = Math.max(context.goalTarget - context.goalCurrent, 0);
      const isParent = context.role === 'papa' || context.role === 'mama';
      if (isParent) {
        contextPrompt = `[Contexto actual del Portal de Padres: Tu hijo está ahorrando para su meta "${context.goalTitle}" ($${context.goalTarget}.00). Lleva acumulado $${context.goalCurrent}.00 y le faltan $${remaining}.00. Como consejero para padres, aporta un tip educativo e inspirador de cómo apoyar este esfuerzo de ahorro.]\n\n`;
      } else {
        contextPrompt = `[Contexto actual del Simulador de Ahorro: El niño tiene un saldo en su billetera de $${context.walletBalance}.00. Su meta actual seleccionada es "${context.goalTitle}", la cual cuesta $${context.goalTarget}.00. Lleva ahorrado $${context.goalCurrent}.00 y le faltan exactamente $${remaining}.00 para alcanzarla. Usa esta información si es pertinente para darle un consejo hiper-personalizado que lo motive.]\n\n`;
      }
    }

    const response = await aiClient.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `${contextPrompt}Pregunta: ${question}`,
      config: {
        systemInstruction: systemInstruction,
        // Using lower temperature for consistent educational alignment
        temperature: 0.7,
        maxOutputTokens: 250,
      }
    });

    if (response && response.text) {
      return response.text.trim();
    }
    
    return "¡Plim! Se me enredaron los hilos del bolsillo por un segundo. ¿Podrías volver a preguntarme? 🧵😊";
  } catch (error) {
    console.error('Error al invocar Gemini API:', error);
    return "¡Ouch! Intenté conectarme con el servidor de la sabiduría del ahorro, pero hubo una pequeña interferencia en la red. ¡Inténtalo de nuevo en un momento! 📡⚡";
  }
}
