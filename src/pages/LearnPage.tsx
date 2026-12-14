import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Lightbulb,
} from 'lucide-react';
import { FOUNDATION_MODULES } from '../data/foundations';
import type { LearningProgress } from '../hooks/useProgress';
import { RoleBadge } from '../components/RoleBadge';
import { FoundationPlayground } from '../components/FoundationPlayground';
import { ModuleQuiz } from '../components/ModuleQuiz';

interface LearnPageProps {
  progress: LearningProgress;
  onToggleComplete: (moduleId: string) => void;
  onQuizPass: (moduleId: string, passed: boolean) => void;
}

export function LearnPage({ progress, onToggleComplete, onQuizPass }: LearnPageProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = FOUNDATION_MODULES[activeIdx];
  const isCompleted = progress.completedModules.includes(current.id);
  const isQuizPassed = Boolean(progress.quizScores[current.id]);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
      <div className="mb-8 max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
          Foundations Path
        </span>
        <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
          Learn n8n Core Concepts From Scratch
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600">
          Work through these 6 short interactive lessons in order. Every concept starts with a
          real-world analogy before showing you what it looks like in n8n.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Module Stepper */}
        <aside className="lg:col-span-4 space-y-2 lg:sticky lg:top-20">
          {FOUNDATION_MODULES.map((mod, idx) => {
            const done = progress.completedModules.includes(mod.id);
            const active = idx === activeIdx;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`w-full text-left rounded-2xl border p-3.5 transition flex items-start gap-3 ${
                  active
                    ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300'
                }`}
              >
                <span
                  className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                    done
                      ? 'bg-emerald-500 text-white'
                      : active
                        ? 'bg-orange-500 text-white'
                        : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {done ? <CheckCircle2 className="h-4 w-4" /> : mod.number}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold leading-snug">{mod.title}</p>
                  <p
                    className={`mt-0.5 text-xs ${
                      active ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {mod.readTime} read + lab
                  </p>
                </div>
              </button>
            );
          })}
        </aside>

        {/* Right Lesson Content */}
        <section className="lg:col-span-8 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
                  Module {current.number}
                </span>
                <RoleBadge role={current.role} />
                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <Clock className="h-3.5 w-3.5" />
                  {current.readTime}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onToggleComplete(current.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition ${
                  isCompleted
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {isCompleted ? 'Completed' : 'Mark as Complete'}
              </button>
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">{current.title}</h2>
              <p className="mt-1.5 text-slate-600">{current.subtitle}</p>
            </div>

            {/* Everyday Analogy */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 space-y-2">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                <Lightbulb className="h-4 w-4 text-amber-600" />
                {current.analogyTitle}
              </div>
              <p className="text-sm text-amber-950/90 leading-relaxed">{current.analogyBody}</p>
            </div>

            {/* Core Points */}
            <div className="space-y-2.5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                What You Need to Know
              </h3>
              <ul className="space-y-2.5">
                {current.coreIdea.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Plain English -> n8n Translation Table */}
            <div className="space-y-2.5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                Plain English → What n8n Calls It
              </h3>
              <div className="overflow-hidden rounded-xl border border-slate-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                    <tr>
                      <th className="px-4 py-2.5">Everyday Idea</th>
                      <th className="px-4 py-2.5">In n8n</th>
                      <th className="px-4 py-2.5 hidden sm:table-cell">What It Means</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {current.n8nTranslation.map((row) => (
                      <tr key={row.n8nTerm} className="bg-white">
                        <td className="px-4 py-3 font-medium text-slate-800">{row.plainTerm}</td>
                        <td className="px-4 py-3 font-mono text-xs font-semibold text-orange-700">
                          {row.n8nTerm}
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-600 hidden sm:table-cell">
                          {row.meaning}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Interactive Lab */}
            <FoundationPlayground kind={current.playground} />

            {/* Common Mistake */}
            <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-4 sm:p-5 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-800">
                <AlertTriangle className="h-4 w-4 text-rose-600" />
                Common Beginner Mistake
              </div>
              <p className="text-sm font-medium text-slate-900">{current.commonMistake.mistake}</p>
              <p className="text-xs text-slate-700">
                <strong>Easy Fix:</strong> {current.commonMistake.fix}
              </p>
            </div>
          </div>

          {/* Quiz */}
          <ModuleQuiz
            key={current.id}
            moduleId={current.id}
            questions={current.quiz}
            alreadyPassed={isQuizPassed}
            onPass={(id, passed) => {
              onQuizPass(id, passed);
              if (passed && !progress.completedModules.includes(id)) {
                onToggleComplete(id);
              }
            }}
          />

          {/* Prev / Next Navigation */}
          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              disabled={activeIdx === 0}
              onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 transition"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous Module
            </button>

            {activeIdx < FOUNDATION_MODULES.length - 1 ? (
              <button
                type="button"
                onClick={() => setActiveIdx((i) => i + 1)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition"
              >
                Next Module
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 transition"
              >
                Start Practical Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
