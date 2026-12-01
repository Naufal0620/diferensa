import { useEffect, useState } from 'react';
import { CheckCircle2, HelpCircle } from 'lucide-react';

export type QuizAnswerStatus = 'unanswered' | 'correct' | 'wrong';

interface QuickCheckQuizProps {
  moduleId: string;
  moduleTitle: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  isCompleted: boolean;
  onComplete: (moduleId: string) => void;
  onAnswerChange?: (hasAnswered: boolean) => void;
  onAnswerStatus?: (status: QuizAnswerStatus) => void;
  resetSignal?: number;
}

export function QuickCheckQuiz({
  moduleId,
  moduleTitle,
  question,
  options,
  correctIndex,
  explanation,
  isCompleted,
  onComplete,
  onAnswerChange,
  onAnswerStatus,
  resetSignal = 0,
}: QuickCheckQuizProps) {
  const storageKey = `diferensa_quiz_answer_${moduleId}`;
  const [selectedIdx, setSelectedIdx] = useState<number | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved !== null) {
        const parsed = Number(saved);
        if (!Number.isNaN(parsed) && parsed >= 0 && parsed < options.length) return parsed;
      }
    } catch {}
    return null;
  });

  useEffect(() => {
    if (resetSignal > 0) {
      setSelectedIdx(null);
      try {
        window.localStorage.removeItem(storageKey);
      } catch {}
      onAnswerChange?.(false);
      onAnswerStatus?.('unanswered');
    }
  }, [resetSignal, storageKey, onAnswerChange, onAnswerStatus]);

  useEffect(() => {
    if (selectedIdx === null) {
      onAnswerStatus?.(isCompleted ? 'correct' : 'unanswered');
    } else {
      onAnswerStatus?.(selectedIdx === correctIndex ? 'correct' : 'wrong');
    }
  }, [selectedIdx, correctIndex, isCompleted, onAnswerStatus]);

  const handleSelect = (idx: number) => {
    setSelectedIdx(idx);
    try {
      window.localStorage.setItem(storageKey, String(idx));
    } catch {}
    onAnswerChange?.(true);
    onAnswerStatus?.(idx === correctIndex ? 'correct' : 'wrong');
    if (idx === correctIndex && !isCompleted) {
      onComplete(moduleId);
    }
  };

  const hasAnswered = selectedIdx !== null;
  const isCorrect = selectedIdx === correctIndex;

  return (
    <div className="rounded-2xl border border-blue-200 bg-white p-6 sm:p-7 space-y-4 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-900 flex items-center justify-center font-bold text-xs">
            <HelpCircle className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-900 block">
              Refleksi Cepat Pemahaman
            </span>
            <h4 className="font-display text-base font-bold text-slate-900">
              Cek Pemahaman: {moduleTitle}
            </h4>
          </div>
        </div>

        {isCompleted && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Tuntas</span>
          </span>
        )}
      </div>

      <p className="text-sm font-semibold text-slate-800 leading-relaxed">
        {question}
      </p>

      <div className="space-y-2.5">
        {options.map((opt, idx) => {
          const isSelected = selectedIdx === idx;
          const isCorrectOption = idx === correctIndex;

          let btnClass = 'bg-slate-50/80 hover:bg-slate-100 border-slate-200 text-slate-800';

          if (hasAnswered) {
            if (isCorrectOption) {
              btnClass = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold ring-1 ring-emerald-500';
            } else if (isSelected) {
              btnClass = 'bg-rose-50 border-rose-400 text-rose-900';
            } else {
              btnClass = 'bg-slate-50/50 border-slate-200 text-slate-400 opacity-60';
            }
          }

          return (
            <button
              key={opt}
              type="button"
              onClick={() => handleSelect(idx)}
              className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer flex items-center justify-between gap-3 ${btnClass}`}
            >
              <span>{opt}</span>
              {hasAnswered && isCorrectOption && (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {hasAnswered && (
        <div
          className={`p-4 rounded-xl text-xs sm:text-sm leading-relaxed ${
            isCorrect
              ? 'bg-emerald-50 border border-emerald-200 text-emerald-900'
              : 'bg-amber-50 border border-amber-200 text-amber-900'
          }`}
        >
          <strong>{isCorrect ? 'Jawaban Tepat! ' : 'Belum Tepat. '}</strong>
          {explanation}
        </div>
      )}
    </div>
  );
}
