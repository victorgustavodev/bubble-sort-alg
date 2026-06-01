/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Sparkles, 
  Settings, 
  HelpCircle, 
  Layers, 
  BookOpen, 
  ShieldQuestion, 
  Github,
  Zap,
  Globe2,
  BookMarked
} from 'lucide-react';
import BackgroundPhysics from './components/BackgroundPhysics';
import BubbleSortSandbox from './components/BubbleSortSandbox';
import EducationalSlides from './components/EducationalSlides';

export default function App() {
  // Navigation tabs: 'sandbox' or 'lessons'
  const [activeTab, setActiveTab] = useState<'sandbox' | 'lessons'>('sandbox');

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between font-sans selection:bg-indigo-600 selection:text-white">
      
      {/* Immersive rising liquid bubbles background */}
      <BackgroundPhysics />

      {/* Primary Container */}
      <div className="relative z-10 flex-grow w-full max-w-7xl mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 md:gap-8">
        
        {/* Main Application Header */}
        <header className="flex flex-col md:flex-row items-center justify-between gap-5 border-b border-white/5 pb-6">
          <div className="text-center md:text-left flex flex-col gap-1.5">
            <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-400/20 px-3 py-1 rounded-full w-fit mx-auto md:mx-0 shadow-inner select-none hover:scale-[1.02] transition-transform">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span className="text-[10px] font-bold tracking-widest uppercase text-cyan-300">Ambiente Científico Fluidizado</span>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-sky-400 via-indigo-300 to-indigo-500 bg-clip-text text-transparent select-none font-display">
              Bubble Sort 3D
            </h1>
            <p className="text-xs text-slate-400 max-w-lg leading-relaxed select-none">
              Aprenda ciência da computação visualmente! As bolhas maiores representam valores pesados flutuando sucessivamente para o topo.
            </p>
          </div>

          {/* Toggle Tabs (Switch) */}
          <div className="bg-slate-900/80 border border-slate-800 p-1.5 rounded-2xl flex items-center gap-1.5 shadow-2xl backdrop-blur-md shrink-0 w-full sm:w-auto">
            <button
              onClick={() => setActiveTab('sandbox')}
              className={`flex items-center justify-center gap-2 text-xs font-semibold px-4.5 py-3 rounded-xl transition-all cursor-pointer w-1/2 sm:w-auto ${
                activeTab === 'sandbox'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/10 scale-100'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'
              }`}
            >
              <Layers className="w-4 h-4 text-cyan-400" />
              Laboratório Virtual
            </button>
            <button
              onClick={() => setActiveTab('lessons')}
              className={`flex items-center justify-center gap-2 text-xs font-semibold px-4.5 py-3 rounded-xl transition-all cursor-pointer w-1/2 sm:w-auto ${
                activeTab === 'lessons'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/10 scale-100'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'
              }`}
            >
              <BookMarked className="w-4 h-4 text-emerald-405 text-emerald-400" />
              Aprender Conceito & Quiz
            </button>
          </div>
        </header>

        {/* Primary View Router */}
        <main className="flex-grow flex flex-col justify-center">
          {activeTab === 'sandbox' ? (
            <BubbleSortSandbox />
          ) : (
            <EducationalSlides />
          )}
        </main>

        {/* Summary Footer Meta informational block */}
        <section className="bg-slate-900/40 border border-slate-900/80 p-5 rounded-2xl backdrop-blur-xs flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 max-w-7xl w-full mx-auto select-none">
          <div className="flex items-center gap-3 text-center md:text-left flex-col md:flex-row">
            <div className="p-2.5 bg-slate-950/85 text-indigo-400 rounded-xl border border-slate-850 shrink-0">
              <Zap className="w-4.5 h-4.5" />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-bold text-slate-400">Física do Empuxo Algorítmico</span>
              <span>Em água, bolhas maiores sobem mais rápido pois deslocam mais volume de fluido. O Bubble Sort mimetiza essa mecânica.</span>
            </div>
          </div>
          <div className="flex items-center gap-2 font-mono text-[10px] shrink-0 text-slate-600">
            <Globe2 className="w-3.5 h-3.5" /> UTF-8 | Português (Brasil) | 2026
          </div>
        </section>

      </div>

      {/* Absolute Bottom signature footer */}
      <footer className="w-full text-center py-4 bg-slate-950/20 text-[10px] text-slate-700 select-none border-t border-white/[0.01]">
        Príncipio da Ordenação por Flutuação e Peso Proporcional Bubble Sort 3D.
      </footer>

    </div>
  );
}
