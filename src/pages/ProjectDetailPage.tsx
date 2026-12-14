import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Lightbulb,
} from 'lucide-react';
import { PRACTICAL_PROJECTS } from '../data/projects';
import type { LearningProgress } from '../hooks/useProgress';
import { ROLE_META, RoleBadge } from '../components/RoleBadge';

interface ProjectDetailPageProps {
  progress: LearningProgress;
  onToggleStep: (projectSlug: string, stepId: string) => void;
  onToggleComplete: (projectSlug: string) => void;
}

export function ProjectDetailPage({
  progress,
  onToggleStep,
  onToggleComplete,
}: ProjectDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const project = PRACTICAL_PROJECTS.find((p) => p.slug === slug);
  const [copied, setCopied] = useState(false);

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-900">Project not found</h1>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Projects
        </Link>
      </div>
    );
  }

  const completedSteps = progress.completedProjectSteps[project.slug] ?? [];
  const isCompleted = progress.completedProjects.includes(project.slug);
  const blueprintText = JSON.stringify(project.n8nBlueprint, null, 2);

  const handleDownloadJson = () => {
    const blob = new Blob([blueprintText], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${project.slug}.n8n.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(blueprintText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be restricted in non-HTTPS contexts.
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" /> All Practical Projects
        </Link>

        <button
          type="button"
          onClick={() => onToggleComplete(project.slug)}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold transition ${
            isCompleted
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          {isCompleted ? 'Project Marked Complete' : 'Mark Project Complete'}
        </button>
      </div>

      {/* Project Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className="text-orange-600 uppercase tracking-wider">{project.number}</span>
          <span className="rounded-full bg-blue-50 border border-blue-200 px-2.5 py-0.5 text-blue-800">
            {project.difficulty}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-slate-700">
            <Clock className="h-3 w-3" />
            {project.estimatedTime}
          </span>
        </div>

        <h1 className="text-3xl font-extrabold text-slate-900">{project.title}</h1>
        <p className="text-base text-slate-600 leading-relaxed">{project.summary}</p>

        <div className="grid sm:grid-cols-2 gap-3 pt-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <span className="text-xs font-bold uppercase text-slate-500">Before Automation</span>
            <p className="mt-1 text-sm text-slate-800">{project.beforeAfter.before}</p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
            <span className="text-xs font-bold uppercase text-emerald-700">After This Build</span>
            <p className="mt-1 text-sm font-medium text-emerald-950">{project.beforeAfter.after}</p>
          </div>
        </div>
      </div>

      {/* Visual Blueprint Pipeline */}
      <div className="rounded-2xl border border-slate-200 p-6 n8n-canvas-grid space-y-4">
        <h2 className="text-lg font-extrabold text-slate-900">Visual Blueprint (Node Map)</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {project.pipeline.map((step, idx) => {
            const meta = ROLE_META[step.role];
            const Icon = meta.Icon;
            return (
              <div key={step.title} className="flex flex-col md:flex-row items-center gap-2">
                <div className="w-full h-full rounded-xl border border-slate-200 bg-white p-4 shadow-xs space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex rounded-lg p-1.5 ${meta.iconBgClass}`}>
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <RoleBadge role={step.role} />
                  </div>
                  <p className="text-sm font-bold text-slate-900">{step.title}</p>
                  <p className="text-[11px] font-mono text-slate-400">{step.n8nNode}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{step.whatItDoes}</p>
                </div>
                {idx < project.pipeline.length - 1 && (
                  <ArrowRight className="h-4 w-4 text-slate-400 shrink-0 rotate-90 md:rotate-0" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Step-by-step build checklist */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xl font-extrabold text-slate-900">Step-by-Step Build Checklist</h2>
          <span className="text-xs font-semibold text-slate-500">
            {completedSteps.length} / {project.buildSteps.length} completed
          </span>
        </div>

        <div className="space-y-3">
          {project.buildSteps.map((step, idx) => {
            const checked = completedSteps.includes(step.id);
            return (
              <div
                key={step.id}
                className={`rounded-xl border p-4 transition ${
                  checked ? 'border-emerald-300 bg-emerald-50/40' : 'border-slate-200 bg-slate-50/40'
                }`}
              >
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleStep(project.slug, step.id)}
                    className="mt-1 h-4 w-4 accent-emerald-600 rounded"
                  />
                  <div className="space-y-1.5">
                    <p
                      className={`text-sm font-bold ${
                        checked ? 'text-emerald-900 line-through' : 'text-slate-900'
                      }`}
                    >
                      Step {idx + 1}: {step.title}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">{step.detail}</p>
                    {step.tip && (
                      <p className="inline-flex items-start gap-1.5 rounded-lg bg-amber-50 border border-amber-200 px-3 py-1.5 text-xs text-amber-900">
                        <Lightbulb className="h-3.5 w-3.5 text-amber-600 shrink-0 mt-0.5" />
                        <span>
                          <strong>Pro Tip:</strong> {step.tip}
                        </span>
                      </p>
                    )}
                  </div>
                </label>
              </div>
            );
          })}
        </div>
      </div>

      {/* Gotchas + Downloadable Blueprint */}
      <div className="grid md:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-6 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-rose-900">
            <AlertTriangle className="h-4 w-4 text-rose-600" />
            Watch Out For These Common Gotchas
          </div>
          <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5">
            {project.gotchas.map((g) => (
              <li key={g} className="leading-relaxed">
                {g}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-900 text-white p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
              Ready-to-Import Blueprint
            </span>
            <h3 className="text-lg font-extrabold">Import Directly Into Your n8n</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Download this valid <code className="text-emerald-300">.json</code> workflow file. In
              n8n, open a blank workflow, click the <strong>⋯</strong> menu at the top right, and
              choose <strong>Import from File</strong> (then connect your own Gmail/Slack/Sheets
              credentials).
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-orange-500 transition"
            >
              <Download className="h-4 w-4" />
              Download .json Blueprint
            </button>
            <button
              type="button"
              onClick={handleCopyJson}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-slate-700 transition"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  Copied JSON!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy JSON
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
