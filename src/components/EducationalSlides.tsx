/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState } from 'react';
import { 
  BookOpen, 
  ChevronRight, 
  ChevronLeft, 
  Award, 
  HelpCircle, 
  Sparkles, 
  RefreshCw, 
  CheckCircle, 
  XCircle, 
  Trophy,
  GraduationCap
} from 'lucide-react';
import { LESSON_SLIDES, QUIZ_QUESTIONS } from '../data/lessons';

export default function EducationalSlides() {
  // Slide Deck state
  const [activeSlideIdx, setActiveSlideIdx] = useState<number>(0);
  
  // Quiz Engine state
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<{questionId: number, isCorrect: boolean}[]>([]);
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);

  // Parse markdown-like strings into clean paragraphs & features for pristine styling
  const renderSlideContent = (markdown: string) => {
    return markdown.split('\n\n').map((paragraph, index) => {
      // Check for bullet lists
      if (paragraph.startsWith('* ') || paragraph.startsWith('- ') || paragraph.includes('\n* ') || paragraph.includes('\n- ')) {
        const lines = paragraph.split('\n').filter(l => l.trim() !== '');
        return (
          <ul key={index} className="list-disc list-outside pl-5 mb-4 text-slate-300 text-sm space-y-2 mt-2">
            {lines.map((line, lIdx) => {
              const cleaned = line.replace(/^[\s*-]+/, '').trim();
              return <li key={lIdx} className="leading-relaxed">{replaceInlineCode(cleaned)}</li>;
            })}
          </ul>
        );
      }

      // Check for numbered lists
      if (/^\d+\.\s/.test(paragraph) || paragraph.includes('\n1. ')) {
        const lines = paragraph.split('\n').filter(l => l.trim() !== '');
        return (
          <ol key={index} className="list-decimal list-outside pl-5 mb-4 text-slate-300 text-sm space-y-2.5 mt-2">
            {lines.map((line, lIdx) => {
              const cleaned = line.replace(/^\d+\.\s+/, '').trim();
              return (
                <li key={lIdx} className="leading-relaxed">
                  {replaceInlineCode(cleaned)}
                </li>
              );
            })}
          </ol>
        );
      }

      return (
        <p key={index} className="text-slate-300 text-sm md:text-base leading-relaxed mb-4 font-sans">
          {replaceInlineCode(paragraph)}
        </p>
      );
    });
  };

  // Inline formatting replacements for things like `A[j]` or $O(n^2)$
  const replaceInlineCode = (text: string) => {
    const parts = text.split(/(`[^`]+`|\$[^\$]+\$)/g);
    return parts.map((part, pIdx) => {
      if (part.startsWith('`') && part.endsWith('`')) {
        const cleaned = part.slice(1, -1);
        return (
          <code key={pIdx} className="bg-slate-950 text-indigo-300 font-mono text-xs px-1.5 py-0.5 rounded border border-slate-800">
            {cleaned}
          </code>
        );
      }
      if (part.startsWith('$') && part.endsWith('$')) {
        const math = part.slice(1, -1);
        return (
          <span key={pIdx} className="font-mono text-sky-400 font-semibold px-0.5">
            {math}
          </span>
        );
      }
      return part;
    });
  };

  // Slide navigation
  const handleNextSlide = () => {
    if (activeSlideIdx < LESSON_SLIDES.length - 1) {
      setActiveSlideIdx(prev => prev + 1);
    }
  };

  const handlePrevSlide = () => {
    if (activeSlideIdx > 0) {
      setActiveSlideIdx(prev => prev - 1);
    }
  };

  // Quiz interactive triggers
  const handleAnswerOptionClick = (optionIdx: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIdx);
    setIsAnswered(true);

    const question = QUIZ_QUESTIONS[currentQuestionIdx];
    const correct = optionIdx === question.correctIndex;
    if (correct) {
      setScore(prev => prev + 1);
    }

    setAnsweredQuestions(prev => [
      ...prev,
      { questionId: question.id, isCorrect: correct }
    ]);
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setIsAnswered(false);

    if (currentQuestionIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setAnsweredQuestions([]);
    setQuizCompleted(false);
  };

  // Calculate award title in Portuguese based on score
  const getMedalAward = (finalScore: number) => {
    const ratio = finalScore / QUIZ_QUESTIONS.length;
    if (ratio === 1) return { title: 'Doutor da Bolha', color: 'text-amber-400 bg-amber-500/10 border-amber-500/35', desc: 'Conhecimento perfeito e irretocável sobre o Bubble Sort!' };
    if (ratio >= 0.75) return { title: 'Mestre da Ordenação', color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/35', desc: 'Excelente entendimento prático e teórico do algoritmo!' };
    if (ratio >= 0.5) return { title: 'Programador Flutuante', color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/35', desc: 'Grande avanço. Compreendeu as bases do funcionamento.' };
    return { title: 'Aprendiz Estagiário', color: 'text-rose-450 bg-rose-500/10 border-rose-500/35', desc: 'A ordenação pode ser confusa! Recomendamos reler os slides e testar a sandbox.' };
  };

  const activeSlide = LESSON_SLIDES[activeSlideIdx];
  const activeQuestion = QUIZ_QUESTIONS[currentQuestionIdx];
  const awardProps = getMedalAward(score);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="educational-panel">
      
      {/* LEFT COLUMN: Concept slide deck (7 cols) */}
      <div className="lg:col-span-7 bg-slate-900/65 border border-slate-800 p-6 md:p-8 rounded-2xl backdrop-blur-md flex flex-col justify-between shadow-xl min-h-[460px]">
        
        {/* Slide Header */}
        <div>
          <div className="flex justify-between items-center mb-5 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-indigo-500/10 border border-indigo-500/35 text-indigo-400 rounded-xl">
                <BookOpen className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Guia de Estudos Teórico</span>
                <span className="font-sans font-extrabold text-slate-100 text-base">Módulo {activeSlide.id} de {LESSON_SLIDES.length}</span>
              </div>
            </div>

            <span className="text-xs bg-indigo-950 border border-indigo-900/70 text-indigo-300 font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              {activeSlide.badge}
            </span>
          </div>

          {/* Slide Body */}
          <div className="flex flex-col gap-2 min-h-[220px]">
            <h3 className="text-xl md:text-2xl font-black text-slate-100 font-sans tracking-tight">
              {activeSlide.title}
            </h3>
            <h4 className="text-xs text-sky-450 uppercase tracking-wider font-semibold font-sans mb-3 text-sky-400">
              {activeSlide.subtitle}
            </h4>
            
            <div className="prose prose-invert max-w-none">
              {renderSlideContent(activeSlide.contentMarkdown)}
            </div>
          </div>
        </div>

        {/* Slide Controls Footer */}
        <div className="flex justify-between items-center mt-6 pt-5 border-t border-slate-800/80">
          
          {/* Step indicators dots */}
          <div className="flex gap-2">
            {LESSON_SLIDES.map((_, idx) => (
              <button
                key={idx}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeSlideIdx ? 'bg-indigo-500 w-6' : 'bg-slate-800 hover:bg-slate-700'
                }`}
                onClick={() => setActiveSlideIdx(idx)}
                title={`Ir para módulo ${idx + 1}`}
              />
            ))}
          </div>

          {/* Control navigation buttons */}
          <div className="flex gap-2">
            <button
              onClick={handlePrevSlide}
              disabled={activeSlideIdx === 0}
              className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors ${
                activeSlideIdx === 0 
                  ? 'bg-slate-950/20 border-slate-900 text-slate-600 pointer-events-none' 
                  : 'bg-slate-950 border-slate-800 hover:bg-slate-850 hover:border-slate-700 text-slate-300'
              }`}
            >
              <ChevronLeft className="w-4 h-4" /> Anterior
            </button>
            
            <button
              onClick={handleNextSlide}
              disabled={activeSlideIdx === LESSON_SLIDES.length - 1}
              className={`px-3 py-2.5 rounded-xl border text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors ${
                activeSlideIdx === LESSON_SLIDES.length - 1 
                  ? 'bg-slate-950/20 border-slate-900 text-slate-600 pointer-events-none' 
                  : 'bg-indigo-650 hover:bg-indigo-550 border-indigo-600 text-white'
              }`}
            >
              Próximo <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

      {/* RIGHT COLUMN: Interactive Quiz Game (5 cols) */}
      <div className="lg:col-span-5 bg-slate-900/65 border border-slate-800 p-6 md:p-8 rounded-2xl backdrop-blur-md flex flex-col justify-between shadow-xl min-h-[460px]">
        {/* Header indicator */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-emerald-500/10 border border-emerald-500/35 text-emerald-400 rounded-xl">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest text-emerald-500">Jogo Avaliativo / Quiz</span>
              <span className="font-sans font-extrabold text-slate-100 text-base">Teste seu Conhecimento</span>
            </div>
          </div>

          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
            {currentQuestionIdx + 1}/{QUIZ_QUESTIONS.length}
          </span>
        </div>

        {/* Dynamic Display depending if completed or active */}
        {!quizCompleted ? (
          <div className="flex flex-col justify-between flex-grow h-full">
            <div>
              {/* Question statement */}
              <h4 className="text-base text-slate-200 font-bold mb-4 font-sans leading-relaxed flex items-start gap-2">
                <HelpCircle className="w-4.5 h-4.5 text-indigo-400 shrink-0 mt-0.5" />
                {activeQuestion.question}
              </h4>

              {/* Answer options list */}
              <div className="flex flex-col gap-2.5 mb-4">
                {activeQuestion.options.map((option, idx) => {
                  let optionClass = 'bg-slate-950 border-slate-850 hover:bg-slate-850 hover:border-slate-700 text-slate-300';
                  let iconElement = null;

                  if (isAnswered) {
                    if (idx === activeQuestion.correctIndex) {
                      // Correct option style (always high contrast green)
                      optionClass = 'bg-emerald-950/80 border-emerald-500 text-emerald-300';
                      iconElement = <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />;
                    } else if (idx === selectedOption) {
                      // This is the chosen option and it is wrong
                      optionClass = 'bg-rose-950/80 border-rose-500 text-rose-300';
                      iconElement = <XCircle className="w-4 h-4 text-rose-450 shrink-0" />;
                    } else {
                      // Not sorted remainder
                      optionClass = 'bg-slate-950/30 border-slate-900 text-slate-500 opacity-50';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleAnswerOptionClick(idx)}
                      disabled={isAnswered}
                      className={`w-full p-3 rounded-xl border text-xs font-semibold text-left transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 ${optionClass}`}
                    >
                      <span className="leading-snug">{option}</span>
                      {iconElement}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Answer justification text explaining why correct */}
            <div>
              {isAnswered && (
                <div className="p-3.5 bg-slate-950/70 border border-slate-850 rounded-xl mb-4 text-[11px] text-slate-400 leading-relaxed font-sans mt-2">
                  <span className="font-bold text-indigo-400 block mb-0.5 uppercase tracking-wide">Justificativa Acadêmica:</span>
                  {activeQuestion.explanation}
                </div>
              )}

              {/* Navigation quiz steps */}
              {isAnswered && (
                <button
                  onClick={handleNextQuestion}
                  className="w-full py-3 rounded-xl font-bold text-xs bg-indigo-650 hover:bg-indigo-550 border border-indigo-600 text-white cursor-pointer transition-all flex items-center justify-center gap-1.5"
                >
                  {currentQuestionIdx < QUIZ_QUESTIONS.length - 1 ? 'Próxima Questão' : 'Ver Meu Desempenho'} <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Quiz scorecard results screen */
          <div className="flex flex-col items-center justify-center py-4 text-center my-auto flex-grow h-full">
            <div className="p-4 bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 rounded-full mb-4">
              <Trophy className="w-10 h-10 text-amber-400" />
            </div>

            <h3 className="text-xl font-extrabold text-slate-100 font-sans tracking-tight mb-1">
              Provocação Concluída!
            </h3>
            <span className="font-sans text-xs text-slate-400 mb-5">Você respondeu a todas as questões.</span>

            {/* Scorecard panel */}
            <div className="w-full bg-slate-950/80 p-5 rounded-2xl border border-slate-850 mb-5 text-center">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Pontuação Final</div>
              <div className="text-3xl font-black font-mono text-cyan-400">{score} / {QUIZ_QUESTIONS.length}</div>
              <span className="text-[11px] text-indigo-300 font-bold font-mono">
                ({Math.round((score / QUIZ_QUESTIONS.length) * 100)}% de acerto)
              </span>

              {/* Gamified Medal representation */}
              <div className={`mt-4 px-4 py-3 rounded-xl border border-dashed flex flex-col items-center justify-center gap-1 ${awardProps.color}`}>
                <div className="font-bold uppercase tracking-wider text-xs flex items-center gap-1">
                  <Award className="w-4 h-4" /> {awardProps.title}
                </div>
                <p className="text-[10px] text-slate-400 text-center font-normal leading-normal px-2">
                  {awardProps.desc}
                </p>
              </div>
            </div>

            <button
              onClick={handleRestartQuiz}
              className="px-5 py-3 rounded-xl border border-slate-850 bg-slate-950 hover:bg-slate-850 text-slate-300 font-semibold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 text-indigo-400" /> Reiniciar Quiz
            </button>
          </div>
        )}

      </div>

    </div>
  );
}
