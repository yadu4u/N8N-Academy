import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Download } from 'lucide-react';
import { PRACTICAL_PROJECTS } from '../data/projects';
import type { LearningProgress } from '../hooks/useProgress';

export function ProjectsPage({ progress }: { progress: LearningProgress }) {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-8">
      <div className="max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
          Hands-On Curriculum
        </span>
        <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
          5 Practical Projects You Can Build Today
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600">
          Each project solves a real everyday problem, walks you through click-by-click setup in
          n8n, and gives you a downloadable <code className="text-xs">.json</code> blueprint you can
          import straight into your own workspace.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {PRACTICAL_PROJECTS.map((project) => {
          const doneSteps = progress.completedProjectSteps[project.slug]?.length ?? 0;
          const totalSteps = project.buildSteps.length;
          const isCompleted = progress.completedProjects.includes(project.slug);

          return (
            <div
              key={project.slug}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between hover:border-slate-300 transition"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                    {project.number}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                      <Clock className="h-3 w-3" />
                      {project.estimatedTime}
                    </span>
                    <span className="rounded-full bg-blue-50 border border-blue-200 px-2.5 py-0.5 text-xs font-semibold text-blue-800">
                      {project.difficulty}
                    </span>
                  </div>
                </div>

                <h2 className="text-xl font-extrabold text-slate-900">{project.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{project.summary}</p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.conceptsUsed.map((concept) => (
                    <span
                      key={concept}
                      className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                    >
                      {concept}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <div className="text-xs font-semibold text-slate-500">
                  {isCompleted ? (
                    <span className="inline-flex items-center gap-1 text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" />
                      Project Completed
                    </span>
                  ) : (
                    <span>
                      Checklist: {doneSteps}/{totalSteps} steps •{' '}
                      <span className="inline-flex items-center gap-1 text-slate-700">
                        <Download className="h-3 w-3 inline" /> JSON included
                      </span>
                    </span>
                  )}
                </div>

                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition"
                >
                  Open Guide
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
