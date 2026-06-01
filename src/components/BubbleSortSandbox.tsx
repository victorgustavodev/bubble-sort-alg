/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  SkipForward, 
  RotateCcw, 
  Undo2, 
  Plus, 
  Shuffle, 
  TrendingDown, 
  TrendingUp, 
  Sparkles, 
  HelpCircle, 
  Trash2, 
  Info,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { AlgorithmState, StepPhase } from '../types';

export default function BubbleSortSandbox() {
  // Preset array configurations
  const PRESETS = {
    random: { name: 'Aleatório', desc: 'Valores embaralhados aleatoriamente.', data: [45, 23, 89, 12, 56, 31, 75, 60] },
    reverse: { name: 'Pior Caso (Reverso)', desc: 'Vetor invertido: maximiza comparações e trocas (O(n²)).', data: [90, 75, 60, 45, 31, 23, 15, 10] },
    sorted: { name: 'Melhor Caso (Ordenado)', desc: 'Vetor ordenado: O(n) na varredura ideal.', data: [10, 20, 30, 40, 50, 60, 70, 80] },
    nearlySorted: { name: 'Quase Ordenado', desc: 'Ligeiramente fora de ordem (apenas um par trocado).', data: [10, 20, 45, 30, 50, 60, 70, 80] },
    duplicates: { name: 'Estabilidade (Iguais)', desc: 'Valores idênticos para observar a estabilidade.', data: [35, 12, 50, 23, 50, 15, 60, 30] } // Index 2 and 4 are both 50
  };

  // Base state
  const [array, setArray] = useState<number[]>([...PRESETS.random.data]);
  const [customInputVal, setCustomInputVal] = useState<string>('');
  
  // Current algorithmic state running
  const [i, setI] = useState<number>(array.length - 1);
  const [j, setJ] = useState<number>(0);
  const [stepPhase, setStepPhase] = useState<StepPhase>('START');
  const [comparing, setComparing] = useState<number[]>([]);
  const [swapping, setSwapping] = useState<number[]>([]);
  const [sortedIndices, setSortedIndices] = useState<number[]>([]);
  const [explanation, setExplanation] = useState<string>('Clique em "Iniciar" ou "Avançar Passo" para iniciar as comparações do Bubble Sort.');
  const [activeLine, setActiveLine] = useState<number | null>(null);
  const [swapCount, setSwapCount] = useState<number>(0);
  const [comparisonCount, setComparisonCount] = useState<number>(0);
  const [isSorted, setIsSorted] = useState<boolean>(false);

  // Step history stack for going backwards!
  const [history, setHistory] = useState<AlgorithmState[]>([]);

  // Simulation play configuration
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(1000); // ms per step

  // Pseudocode definition
  const pseudocode = [
    { text: "procedimento bubbleSort(Vetor A)", line: 0 },
    { text: "  para i de comprimento(A)-1 até 1 faça", line: 1 },
    { text: "    para j de 0 até i - 1 faça", line: 2 },
    { text: "      se A[j] > A[j + 1] então", line: 3 },
    { text: "        trocar(A[j], A[j + 1])", line: 4 }
  ];

  // Sync state helpers
  const getCoreState = (): AlgorithmState => ({
    array: [...array],
    i,
    j,
    stepPhase,
    comparing: [...comparing],
    swapping: [...swapping],
    sortedIndices: [...sortedIndices],
    explanation,
    activeLine,
    swapCount,
    comparisonCount,
    isSorted
  });

  const loadState = (s: AlgorithmState) => {
    setArray(s.array);
    setI(s.i);
    setJ(s.j);
    setStepPhase(s.stepPhase);
    setComparing(s.comparing);
    setSwapping(s.swapping);
    setSortedIndices(s.sortedIndices);
    setExplanation(s.explanation);
    setActiveLine(s.activeLine);
    setSwapCount(s.swapCount);
    setComparisonCount(s.comparisonCount);
    setIsSorted(s.isSorted);
  };

  // Pre-load preset
  const handleLoadPreset = (presetKey: keyof typeof PRESETS) => {
    setIsPlaying(false);
    const selected = PRESETS[presetKey];
    setArray([...selected.data]);
    setHistory([]);
    resetStateWithArray(selected.data);
  };

  // Reset algorithm state with a specific target array
  const resetStateWithArray = (target: number[]) => {
    setI(target.length - 1);
    setJ(0);
    setStepPhase('START');
    setComparing([]);
    setSwapping([]);
    setSortedIndices([]);
    setSwapCount(0);
    setComparisonCount(0);
    setIsSorted(false);
    setExplanation('Vetor carregado e pronto para ordenação. Clique em Iniciar.');
    setActiveLine(null);
    setHistory([]);
  };

  // Trigger manual reset of currently active array
  const handleResetCurrent = () => {
    setIsPlaying(false);
    resetStateWithArray(array);
  };

  // Add a value to the current array manually (bounded)
  const handleAddManualValue = () => {
    const val = parseInt(customInputVal.trim());
    if (isNaN(val) || val < 10 || val > 100) {
      alert('Por favor, insira um número entre 10 e 100 para manter a harmonia visual das bolhas.');
      return;
    }
    if (array.length >= 12) {
      alert('Limite visual máximo é de 12 bolhas na tela para não esmagar a animação.');
      return;
    }
    const newArray = [...array, val];
    setArray(newArray);
    setCustomInputVal('');
    resetStateWithArray(newArray);
  };

  // Load a comma separated custom vector
  const handleLoadCSV = (csvString: string) => {
    const parsed = csvString
      .split(',')
      .map(part => parseInt(part.trim()))
      .filter(num => !isNaN(num) && num >= 10 && num <= 100);
    
    if (parsed.length < 3) {
      alert('Por favor, informe no mínimo 3 valores válidos entre 10 e 100.');
      return;
    }
    if (parsed.length > 12) {
      alert('Mapeamento limitado para até 12 bolhas para preservar as proporções na tela.');
      return;
    }
    
    setArray(parsed);
    resetStateWithArray(parsed);
  };

  // Generate completely random new vector
  const handleGenerateRandom = () => {
    setIsPlaying(false);
    const count = 7 + Math.floor(Math.random() * 4); // 7 to 10 bubbles
    const generated = Array.from({ length: count }, () => Math.floor(Math.random() * 85) + 15);
    setArray(generated);
    resetStateWithArray(generated);
  };

  // CORE: Progression step-forward of Bubble Sort State Machine
  const stepForward = () => {
    if (isSorted) return;

    // Save history before modifying state
    const currentStateSnapshot = getCoreState();
    setHistory(prev => [...prev, currentStateSnapshot]);

    const activeArray = [...array];
    
    // START PHASE
    if (stepPhase === 'START') {
      const outerLimit = activeArray.length - 1;
      setI(outerLimit);
      setJ(0);
      setComparing([0, 1]);
      setSwapping([]);
      setStepPhase('COMPARE');
      setActiveLine(3);
      setComparisonCount(1);
      setExplanation(`Iniciando a varredura: Comparamos os dois primeiros vizinhos no índice 0 e 1. A bolha ${activeArray[0]} é maior que ${activeArray[1]}?`);
      return;
    }

    // COMPARE PHASE
    if (stepPhase === 'COMPARE') {
      // Look at current elements
      const valLeft = activeArray[j];
      const valRight = activeArray[j + 1];

      if (valLeft > valRight) {
        // Prepare to swap on next step
        setComparing([]);
        setSwapping([j, j + 1]);
        setStepPhase('SWAP');
        setActiveLine(4);
        setExplanation(`Vimos que ${valLeft} > ${valRight}. A bolha mais pesada (${valLeft}) deve flutuar e subir para a direita, empurrando a bolha menor (${valRight}) para a esquerda.`);
      } else {
        // No swap needed, proceed directly to advance
        setComparing([j, j + 1]);
        setSwapping([]);
        setStepPhase('ADVANCE');
        setActiveLine(3);
        setExplanation(`Vimos que ${valLeft} ≤ ${valRight}. Nenhuma troca necessária, pois as bolhas já estão na ordem correta.`);
      }
      return;
    }

    // SWAP PHASE
    if (stepPhase === 'SWAP') {
      const temp = activeArray[j];
      activeArray[j] = activeArray[j + 1];
      activeArray[j + 1] = temp;
      
      setArray(activeArray);
      setComparing([]);
      setSwapping([j, j + 1]);
      setSwapCount(prev => prev + 1);
      setStepPhase('ADVANCE'); // transition to pointer check
      setActiveLine(4);
      setExplanation(`Troca concluída: A bolha ${temp} flutuou uma posição para a direita.`);
      return;
    }

    // ADVANCE PHASE
    if (stepPhase === 'ADVANCE') {
      setComparing([]);
      setSwapping([]);

      const nextJ = j + 1;

      // Check if we hit the outer boundary 'i'
      if (nextJ >= i) {
        // Inner loop is done! 'i' is now sorted
        const newSorted = [i, ...sortedIndices];
        setSortedIndices(newSorted);

        const nextI = i - 1;

        if (nextI <= 0) {
          // All sorted! Fill remainder
          const allIndices = Array.from({ length: activeArray.length }, (_, k) => k);
          setSortedIndices(allIndices);
          setIsSorted(true);
          setIsPlaying(false);
          setStepPhase('DONE');
          setActiveLine(null);
          setExplanation('Parabéns! O vetor está perfeitamente ordenado. Todas as bolhas pesadas subiram para suas posições estáveis no topo.');
        } else {
          setI(nextI);
          setJ(0);
          setStepPhase('COMPARE');
          setComparing([0, 1]);
          setComparisonCount(prev => prev + 1);
          setActiveLine(1);
          setExplanation(`Finalizamos esta varredura! A bolha mais pesada restante foi estabilizada na posição ${i}. Agora reduzimos o espaço de análise para i = ${nextI} e recomeçamos do índice 0.`);
        }
      } else {
        // Regular incremental advance
        setJ(nextJ);
        setComparing([nextJ, nextJ + 1]);
        setComparisonCount(prev => prev + 1);
        setStepPhase('COMPARE');
        setActiveLine(2);
        setExplanation(`Avançando o cursor 'j' para o índice ${nextJ}. Agora vamos comparar as bolhas nos índices ${nextJ} e ${nextJ + 1}: ${activeArray[nextJ]} com ${activeArray[nextJ + 1]}.`);
      }
    }
  };

  // Step-backward execution: restoring former frame
  const stepBackward = () => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    setHistory(prev => prev.slice(0, -1));
    loadState(previous);
  };

  // Auto-play interval triggers
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (isPlaying && !isSorted) {
      timer = setTimeout(() => {
        stepForward();
      }, speed);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [isPlaying, isSorted, stepPhase, i, j, array, speed, sortedIndices]);

  // Helper calculation for bubble rendering diameters
  const getBubbleStyle = (val: number) => {
    // Proportional calculation from 15 to 100 mapping to 68px to 115px
    const minVal = 10;
    const maxVal = 100;
    const minSize = 65;
    const maxSize = 110;
    const diameter = minSize + ((val - minVal) / (maxVal - minVal)) * (maxSize - minSize);
    return {
      width: `${diameter}px`,
      height: `${diameter}px`
    };
  };

  return (
    <div className="w-full flex flex-col gap-6" id="bubble-sandbox-view">
      
      {/* Configuration Hub: Presets and Manual Entries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 z-10">
        
        {/* Preset Selector buttons */}
        <div className="lg:col-span-7 bg-slate-900/65 border border-slate-800 p-5 rounded-2xl backdrop-blur-md flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-300 mb-2 flex items-center gap-2">
              <Shuffle className="w-4 h-4 text-cyan-400" />
              1. Escolha um Vetor de Teste Comercial ou Didático:
            </h3>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Diferentes arranjos de dados ilustram as qualidades do Bubble Sort de forma teórica. Clique para carregar:
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {(Object.keys(PRESETS) as Array<keyof typeof PRESETS>).map((key) => {
              const isSelectedPreset = JSON.stringify(PRESETS[key].data) === JSON.stringify(array) && stepPhase === 'START';
              return (
                <button
                  key={key}
                  id={`preset-btn-${key}`}
                  onClick={() => handleLoadPreset(key)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold text-left transition-all duration-200 border cursor-pointer hover:scale-[1.02] ${
                    isSelectedPreset 
                      ? 'bg-cyan-950/80 border-cyan-500 text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.15)]' 
                      : 'bg-slate-950/40 border-slate-800 text-slate-300 hover:bg-slate-850 hover:border-slate-700'
                  }`}
                  title={PRESETS[key].desc}
                >
                  <div className="font-bold flex items-center gap-1.5">
                    {key === 'reverse' && <TrendingDown className="w-3.5 h-3.5 text-rose-400" />}
                    {key === 'sorted' && <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />}
                    {key === 'duplicates' && <Sparkles className="w-3.5 h-3.5 text-purple-400" />}
                    {PRESETS[key].name}
                  </div>
                  <div className="text-[10px] text-slate-500 font-normal mt-0.5 mt-1">
                    [{PRESETS[key].data.join(', ')}]
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom Input controls */}
        <div className="lg:col-span-5 bg-slate-900/65 border border-slate-800 p-5 rounded-2xl backdrop-blur-md flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-300 mb-2 flex items-center gap-2">
              <Plus className="w-4 h-4 text-emerald-400" />
              2. Personalizar Elementos / Valores do Vetor:
            </h3>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Crie seu próprio vetor digitando números separados por vírgula ou adicionando bolhas de tamanho proporcional:
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {/* Comma separated direct generation */}
            <div className="flex gap-2">
              <input
                type="text"
                id="csv-input-field"
                placeholder="Exemplo: 35, 12, 70, 95, 40"
                className="flex-grow bg-slate-950 text-slate-200 text-xs px-3 py-2 rounded-xl border border-slate-800 focus:outline-hidden focus:border-indigo-500 font-mono transition-colors"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleLoadCSV(e.currentTarget.value);
                  }
                }}
              />
              <button
                id="apply-csv-btn"
                onClick={() => {
                  const el = document.getElementById('csv-input-field') as HTMLInputElement;
                  if (el) handleLoadCSV(el.value);
                }}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap"
              >
                Aplicar Seq.
              </button>
            </div>

            {/* Bubble spawner input */}
            <div className="flex gap-2">
              <input
                type="number"
                id="manual-number-input"
                min="10"
                max="100"
                value={customInputVal}
                onChange={(e) => setCustomInputVal(e.target.value)}
                placeholder="Valor (10 a 100)"
                className="bg-slate-950 text-slate-200 text-xs px-3 py-2 rounded-xl border border-slate-800 focus:outline-hidden focus:border-indigo-500 font-mono transition-colors w-2/3"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddManualValue();
                }}
              />
              <button
                id="spawn-bubble-btn"
                onClick={handleAddManualValue}
                className="bg-emerald-600/90 hover:bg-emerald-500 text-white font-semibold text-xs py-2 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1 flex-grow"
              >
                <Plus className="w-3.5 h-3.5" /> Adicionar
              </button>
              <button
                id="clear-array-btn"
                onClick={() => {
                  setArray([]);
                  resetStateWithArray([]);
                }}
                title="Limpar vetor"
                className="p-2 border border-slate-800 hover:bg-rose-950/30 hover:border-rose-900/60 text-slate-400 hover:text-rose-400 rounded-xl transition-all cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Visual Canvas: Show visual representations of bubble flutes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* Playboard stage area (7 cols) */}
        <div className="lg:col-span-8 bg-slate-900/40 border border-slate-850/80 rounded-2xl p-5 md:p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden backdrop-blur-xs min-h-[440px]">
          
          {/* Depth Liquid Overlay effect */}
          <div className="absolute inset-x-0 bottom-0 top-[40%] bg-gradient-to-t from-sky-950/20 to-transparent pointer-events-none z-0" />
          
          {/* Statistics board bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 bg-slate-950/50 px-4 py-2.5 rounded-xl border border-slate-900 z-10">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
              Comparações: <span className="font-mono text-cyan-400 font-bold text-sm ml-0.5">{comparisonCount}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              Trocas Efetuadas: <span className="font-mono text-emerald-400 font-bold text-sm ml-0.5">{swapCount}</span>
            </div>
            <div className="flex items-center gap-2">
              Índice Interno (j): <span className="font-mono text-indigo-400 font-bold text-sm ml-0.5">{j}</span>
            </div>
            <div className="flex items-center gap-2">
              Limite Estável (i): <span className="font-mono text-sky-400 font-bold text-sm ml-0.5">{i}</span>
            </div>
          </div>

          {/* Liquid Sandbox Stage */}
          <div className="flex justify-around items-end h-64 px-1 md:px-3 pt-6 pb-2 z-10 relative overflow-x-auto min-w-full">
            {array.length === 0 ? (
              <div className="text-center my-auto text-slate-500 text-xs py-10 flex flex-col items-center gap-2">
                <HelpCircle className="w-8 h-8 text-slate-600" />
                Vetor vazio. Adicione bolhas ou escolha um preset acima para começar!
              </div>
            ) : (
              array.map((value, idx) => {
                const specStyle = getBubbleStyle(value);
                const isComparing = comparing.includes(idx);
                const isSwapping = swapping.includes(idx);
                const isAlreadySorted = sortedIndices.includes(idx);

                // CSS 3D Sphere styling matching the "Sleek Interface" colors and glows
                let sizeScaling = 'scale-100';
                let offsetTranslation = 'translate-y-0';
                let ambientGlossShadow = '0 20px 40px rgba(0,0,0,0.4)'; // standard deep drop shadow
                let sphereClass = 'bubble-default';
                let statusLabel = '';

                if (isComparing) {
                  sizeScaling = 'scale-110';
                  offsetTranslation = '-translate-y-5';
                  ambientGlossShadow = '0 30px 60px rgba(245,158,11,0.3)'; // yellow glow
                  sphereClass = 'bubble-comparing';
                  statusLabel = 'Comparando';
                } else if (isSwapping) {
                  sizeScaling = 'scale-120';
                  offsetTranslation = '-translate-y-10';
                  ambientGlossShadow = '0 40px 80px rgba(239,68,68,0.4)'; // crimson glow
                  sphereClass = 'bubble-swapping';
                  statusLabel = 'Trocando!';
                } else if (isAlreadySorted) {
                  sphereClass = 'bubble-sorted';
                  ambientGlossShadow = '0 15px 30px rgba(4,120,87,0.15)';
                  statusLabel = 'Ordenada';
                }

                return (
                  <div 
                    key={idx}
                    id={`bubble-container-${idx}`}
                    className={`flex flex-col items-center transition-all duration-300 ease-out flex-shrink-0`}
                    style={{
                      transform: `${offsetTranslation} scale(${sizeScaling.replace('scale-', '') as any / 100})`,
                      width: '64px'
                    }}
                  >
                    {/* State Text Badge */}
                    <span className={`text-[9px] font-bold uppercase tracking-wider mb-2 h-3.5 select-none transition-opacity ${
                      statusLabel ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    } ${
                      isSwapping ? 'text-rose-400' : isComparing ? 'text-amber-400' : 'text-emerald-400'
                    }`}>
                      {statusLabel}
                    </span>

                    {/* 3D Glassmorphic Sleek Sphere */}
                    <div
                      className={`sphere animate-bob ${sphereClass}`}
                      style={{
                        ...specStyle,
                        boxShadow: `inset -10px -10px 20px rgba(0,0,0,0.5), ${ambientGlossShadow}`,
                      }}
                    >
                      {/* Numeric data representation */}
                      <span className="text-white text-lg font-black tracking-tight drop-shadow-[0_2px_5px_rgba(0,0,0,0.85)] z-10 font-sans">
                        {value}
                      </span>
                    </div>

                    {/* Shadow dispersion representation */}
                    <div 
                      className="h-2 rounded-full bg-slate-950/65 filter blur-[4px] mt-4 transition-all duration-300"
                      style={{
                        width: `calc(0.7 * ${specStyle.width})`,
                        opacity: isSwapping ? 0.12 : isComparing ? 0.28 : 0.6,
                        transform: isSwapping ? 'scale(0.5) translateY(10px)' : isComparing ? 'scale(0.7) translateY(6px)' : 'scale(1)'
                      }}
                    />

                    {/* Index pointer labels */}
                    <span className="text-slate-500 font-mono text-[10px] mt-1.5 font-semibold">
                      [{idx}] {idx === j ? '(j)' : idx === j + 1 ? '(j+1)' : ''}
                    </span>
                  </div>
                );
              })
            )}
          </div>

          {/* Dynamic Narrator text bubble */}
          <div className="mt-5 p-4 bg-slate-950/70 border border-slate-850 rounded-2xl flex items-start gap-3.5 z-10 transition-all duration-300">
            <div className="p-2 bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 rounded-xl shrink-0">
              <Info className="w-5 h-5" />
            </div>
            <div className="flex flex-col gap-1 select-none">
              <span className="text-[10px] font-bold text-indigo-400 tracking-widest uppercase">Narrador de Fluxo</span>
              <p className="text-sm text-slate-200 leading-relaxed font-sans">{explanation}</p>
            </div>
          </div>

        </div>

        {/* Code Tracker panel (4 cols) */}
        <div className="lg:col-span-4 bg-slate-900/65 border border-slate-800 p-5 rounded-2xl backdrop-blur-md flex flex-col justify-between shadow-2xl">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-300 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse"></span>
                Rastreamento Científico
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-500 border border-slate-800">Pseudocódigo</span>
            </div>

            {/* Micro lines tracker visual */}
            <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-900 font-mono text-xs overflow-x-auto">
              {pseudocode.map((line, idx) => (
                <div
                  key={line.line}
                  style={{ whiteSpace: 'pre' }}
                  className={`py-1.5 transition-all duration-150 ${
                    activeLine === line.line
                      ? 'active-line-sleek text-sky-400 font-bold'
                      : 'pl-3 text-slate-500 opacity-60'
                  }`}
                >
                  <span className="text-[9px] text-slate-600 inline-block w-4 mr-2 select-none">{idx + 1}</span>
                  {line.text}
                </div>
              ))}
            </div>

            {/* Variable display matrix */}
            <div className="flex flex-col gap-2 p-3 bg-slate-950/35 border border-slate-900 rounded-xl">
              <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1">Mapeador de Escopo</span>
              <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                <div className="bg-slate-950 px-2.5 py-1.5 rounded-lg border border-slate-900 flex justify-between">
                  <span className="text-indigo-400 font-bold">j (Atual):</span> Let {j}
                </div>
                <div className="bg-slate-950 px-2.5 py-1.5 rounded-lg border border-slate-900 flex justify-between">
                  <span className="text-cyan-400 font-bold">j + 1:</span> Let {j + 1}
                </div>
                <div className="bg-slate-950 px-2.5 py-1.5 rounded-lg border border-slate-900 flex justify-between">
                  <span className="text-sky-400 font-bold">i (Estável):</span> Let {i}
                </div>
                <div className="bg-slate-950 px-2.5 py-1.5 rounded-lg border border-slate-900 flex justify-between">
                  <span className="text-purple-400 font-bold">Status:</span> <span>{stepPhase}</span>
                </div>
              </div>
            </div>

            {/* Stabilization explanation */}
            <div className="p-3.5 bg-indigo-950/15 border border-indigo-900/40 rounded-xl text-xs text-slate-300 leading-relaxed">
              <h4 className="font-bold text-indigo-300 flex items-center gap-1.5 mb-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Estabilidade do Bubble Sort:
              </h4>
              Note como chaves de valor idêntico (como no preset <span className="text-cyan-300 font-mono">Estabilidade</span>) permanecem em sua ordem de chegada original. Isso prova que o algoritmo é **estável**!
            </div>
          </div>

          <div className="mt-4 p-2 bg-slate-950/50 rounded-xl border border-slate-900 flex items-center gap-2 justify-center text-[10px] text-slate-500">
            <Lock className="w-3 h-3 text-emerald-500" /> Operações executáveis na Sandbox
          </div>

        </div>

      </div>

      {/* Control Console Menu footer */}
      <div className="bg-gradient-to-r from-slate-900/90 to-slate-950/90 border border-slate-800 rounded-2xl p-5 md:p-6 flex flex-col md:flex-row items-center justify-between gap-6 z-10 shadow-2xl">
        
        {/* Speed adjustment slider */}
        <div className="w-full md:w-auto flex flex-col gap-2 shrink-0">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Frequência de Passo (Velocidade)
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500">2.0s (Lento)</span>
            <input 
              type="range" 
              min="200" 
              max="2000" 
              step="100"
              value={2200 - speed} 
              onChange={(e) => setSpeed(2200 - parseInt(e.target.value))}
              className="w-36 h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <span className="text-xs text-slate-500">0.2s (Rápido)</span>
          </div>
        </div>

        {/* Action console buttons */}
        <div className="flex flex-wrap items-center justify-end gap-3 w-full md:w-auto">
          {/* Step Back button */}
          <button
            id="step-back-btn"
            onClick={stepBackward}
            disabled={history.length === 0}
            className={`px-3.5 py-3 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              history.length === 0 
                ? 'bg-slate-950/30 border-slate-900 text-slate-600 pointer-events-none' 
                : 'bg-slate-950 hover:bg-slate-850 border-slate-800 text-slate-300 hover:text-white'
            }`}
            title="Desfazer o último passo executado"
          >
            <Undo2 className="w-4 h-4" /> Desfazer Passo
          </button>

          {/* Reset button */}
          <button
            id="reset-algorithm-btn"
            onClick={handleResetCurrent}
            className="px-4 py-3 rounded-xl border border-slate-800 bg-slate-950 hover:bg-slate-850 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Reiniciar Varredura
          </button>

          {/* Random generator */}
          <button
            id="generate-random-btn"
            onClick={handleGenerateRandom}
            className="px-4 py-3 rounded-xl border border-slate-800 bg-slate-950 hover:bg-slate-850 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Shuffle className="w-4 h-4 text-cyan-400" /> Embaralhar Novo
          </button>

          {/* Forward step Button */}
          <button
            id="step-forward-btn"
            onClick={stepForward}
            disabled={isSorted || isPlaying}
            className={`px-4 py-3 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer select-none ${
              isSorted || isPlaying 
                ? 'bg-indigo-950/20 border-indigo-950 text-indigo-700 pointer-events-none' 
                : 'bg-indigo-950 hover:bg-indigo-900/60 active:bg-indigo-950 border-indigo-700 text-indigo-300 hover:text-white shadow-lg'
            }`}
          >
            <SkipForward className="w-4 h-4" /> Avançar Passo
          </button>

          {/* Play / Pause main button */}
          <button
            id="play-pause-btn"
            onClick={() => setIsPlaying(!isPlaying)}
            disabled={isSorted}
            className={`px-6 py-3 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-all cursor-pointer shadow-lg hover:scale-[1.02] select-none ${
              isSorted ? 'bg-slate-800 border-slate-700 text-slate-500 pointer-events-none shadow-none' :
              isPlaying 
                ? 'bg-amber-600 hover:bg-amber-500 text-white shadow-amber-600/10' 
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/20'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-current" /> Pausar Simulação
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" /> Iniciar Autoreprodução
              </>
            )}
          </button>
        </div>

      </div>

    </div>
  );
}
