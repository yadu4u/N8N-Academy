import { useState } from 'react';
import { ArrowRight, CheckCircle2, Play, RotateCcw } from 'lucide-react';
import { ROLE_META, RoleBadge } from './RoleBadge';
import type { NodeRole } from '../data/foundations';

const DEMO_STEPS: {
  id: string;
  title: string;
  role: NodeRole;
  plain: string;
  dataPreview: string;
}[] = [
  {
    id: 'trigger',
    title: '1. Form Submitted',
    role: 'trigger',
    plain: 'Alex fills out your "Contact Us" form ($2,400 budget).',
    dataPreview: 'Card created: { name: "Alex", budget: "$2,400" }',
  },
  {
    id: 'if',
    title: '2. Budget >= $1,000?',
    role: 'logic',
    plain: 'IF node checks the card: $2,400 is over $1,000 -> TRUE!',
    dataPreview: 'Decision: Route to VIP True path',
  },
  {
    id: 'slack',
    title: '3. Alert Team in Slack',
    role: 'action',
    plain: 'Slack posts instantly: "New VIP Lead: Alex ($2,400)!"',
    dataPreview: 'Delivered to #vip-leads in 0.4s',
  },
];

export function HeroMiniDemo() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [hasRun, setHasRun] = useState(false);

  const handleRun = () => {
    setHasRun(true);
    setActiveIndex((prev) => (prev >= DEMO_STEPS.length - 1 ? 0 : prev + 1));
  };

  const current = DEMO_STEPS[activeIndex];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-lg shadow-slate-200/60 n8n-canvas-grid">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
            60-Second Live Preview
          </span>
          <h3 className="text-sm font-bold text-slate-900">
            Watch How a Simple 3-Node n8n Workflow Runs
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleRun}
            className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-orange-700 transition"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            {hasRun
              ? activeIndex < DEMO_STEPS.length - 1
                ? 'Step Forward'
                : 'Replay Demo'
              : 'Run Demo Step'}
          </button>
          {hasRun && (
            <button
              type="button"
              onClick={() => {
                setActiveIndex(0);
                setHasRun(false);
              }}
              aria-label="Reset demo"
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
        {DEMO_STEPS.map((step, idx) => {
          const meta = ROLE_META[step.role];
          const Icon = meta.Icon;
          const isActive = idx === activeIndex;
          const isCompleted = hasRun && idx < activeIndex;

          return (
            <div key={step.id} className="relative flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setHasRun(true);
                  setActiveIndex(idx);
                }}
                className={`w-full text-left rounded-xl border bg-white p-3.5 transition h-full flex flex-col justify-between ${
                  isActive
                    ? `${meta.borderClass} ring-2 ${meta.ringClass} shadow-md`
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className={`inline-flex rounded-lg p-1.5 ${meta.iconBgClass}`}>
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    {isCompleted ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <RoleBadge role={step.role} />
                    )}
                  </div>
                  <p className="text-sm font-bold text-slate-900">{step.title}</p>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">{step.plain}</p>
                </div>
              </button>
              {idx < DEMO_STEPS.length - 1 && (
                <ArrowRight
                  className={`hidden md:block h-4 w-4 shrink-0 ${
                    isActive ? 'text-orange-500 animate-flow-arrow' : 'text-slate-300'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-900 px-4 py-3 text-xs text-slate-200 flex flex-wrap items-center justify-between gap-2">
        <span>
          <strong className="text-orange-300">Active Step Output:</strong> {current.dataPreview}
        </span>
        <span className="text-slate-400">Click any node or press Step Forward</span>
      </div>
    </div>
  );
}
