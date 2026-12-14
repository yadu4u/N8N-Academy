import { useState } from 'react';
import { CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import type { QuizQuestion } from '../data/foundations';

interface ModuleQuizProps {
  moduleId: string;
  questions: QuizQuestion[];
  alreadyPassed: boolean;
  onPass: (moduleId: string, passed: boolean) => void;
}

export function ModuleQuiz({ moduleId, questions, alreadyPassed, onPass }: ModuleQuizProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const handleSelect = (questionId: string, optionIndex: number) => {
    const next = { ...answers, [questionId]: optionIndex };
    setAnswers(next);

    const allAnswered = questions.every((q) => next[q.id] !== undefined);
    if (allAnswered) {
      const allRight = questions.every((q) => next[q.id] === q.correctIndex);
      if (allRight) {
        onPass(moduleId, true);
      }
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-orange-500" />
          <h4 className="text-base font-bold text-slate-900">Quick Sanity Check</h4>
        </div>
        {alreadyPassed && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Passed!
          </span>
        )}
      </div>

      <div className="space-y-5">
        {questions.map((q, qIdx) => {
          const picked = answers[q.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;

          return (
            <div key={q.id} className="space-y-2.5">
              <p className="text-sm font-semibold text-slate-800">
                {qIdx + 1}. {q.question}
              </p>
              <div className="grid gap-2">
                {q.options.map((opt, optIdx) => {
                  const selected = picked === optIdx;
                  const rightOption = optIdx === q.correctIndex;
                  let style =
                    'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 hover:bg-slate-100';

                  if (isAnswered) {
                    if (rightOption) {
                      style = 'border-emerald-300 bg-emerald-50 text-emerald-900 font-medium';
                    } else if (selected) {
                      style = 'border-rose-300 bg-rose-50 text-rose-900';
                    } else {
                      style = 'border-slate-200 bg-white text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelect(q.id, optIdx)}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${style}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && rightOption && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      )}
                      {isAnswered && selected && !rightOption && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                      )}
                    </button>
                  );
                })}
              </div>
              {isAnswered && (
                <p
                  className={`text-xs rounded-lg px-3 py-2 ${
                    isCorrect ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-900'
                  }`}
                >
                  {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
