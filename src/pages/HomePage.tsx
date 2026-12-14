import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  FlaskConical,
  FolderKanban,
  Lightbulb,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { HeroMiniDemo } from '../components/HeroMiniDemo';
import { FOUNDATION_MODULES } from '../data/foundations';
import { PRACTICAL_PROJECTS } from '../data/projects';

export function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="n8n-hero-grid border-b border-slate-200/80 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-bold text-orange-700">
              <Lightbulb className="h-3.5 w-3.5" />
              Zero coding background required
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              {SITE_CONFIG.tagline}
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
              {SITE_CONFIG.subTagline}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/learn"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 transition"
              >
                <BookOpen className="h-4 w-4" />
                Start From Scratch
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/sandbox"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition"
              >
                <FlaskConical className="h-4 w-4 text-orange-600" />
                Try Visual Sandbox
              </Link>
            </div>
          </div>

          <HeroMiniDemo />
        </div>
      </section>

      {/* Why This Works */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 space-y-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            3 Steps From Complete Beginner to Real Automations
          </h2>
          <p className="mt-2 text-slate-600">
            Most tutorials throw words like “JSON payloads” and “HTTP POST” at you on slide one.{' '}
            {SITE_CONFIG.siteName} flips the order: understand the real-world idea first, test it
            visually, then build something useful.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          <Link
            to="/learn"
            className="group rounded-2xl border border-slate-200 bg-white p-6 hover:border-orange-300 hover:shadow-md transition"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-700 mb-4">
              <BookOpen className="h-5 w-5" />
            </span>
            <p className="text-xs font-bold uppercase tracking-wider text-orange-600">Step 1</p>
            <h3 className="mt-1 text-lg font-bold text-slate-900 group-hover:text-orange-700">
              6 Plain-English Foundations
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Learn Triggers, Data Cards (JSON), Mail-Merge Mapping, Branching, and Webhooks using
              everyday analogies and mini interactive labs.
            </p>
            <p className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-slate-900">
              {FOUNDATION_MODULES.length} interactive modules <ArrowRight className="h-3.5 w-3.5" />
            </p>
          </Link>

          <Link
            to="/sandbox"
            className="group rounded-2xl border border-slate-200 bg-white p-6 hover:border-blue-300 hover:shadow-md transition"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700 mb-4">
              <FlaskConical className="h-5 w-5" />
            </span>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600">Step 2</p>
            <h3 className="mt-1 text-lg font-bold text-slate-900 group-hover:text-blue-700">
              Interactive Visual Sandbox
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Edit sample customer leads, step through nodes one by one, and toggle between “Human
              Card” and “n8n JSON” without installing anything.
            </p>
            <p className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-slate-900">
              Open live simulator <ArrowRight className="h-3.5 w-3.5" />
            </p>
          </Link>

          <Link
            to="/projects"
            className="group rounded-2xl border border-slate-200 bg-white p-6 hover:border-emerald-300 hover:shadow-md transition"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 mb-4">
              <FolderKanban className="h-5 w-5" />
            </span>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">Step 3</p>
            <h3 className="mt-1 text-lg font-bold text-slate-900 group-hover:text-emerald-700">
              5 Practical Projects + Blueprints
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Build real workflows—Morning Briefing Bot, Contact Router, Receipt Organizer, AI Email
              Drafter—and download importable <code className="text-xs">.json</code> templates.
            </p>
            <p className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-slate-900">
              Explore {PRACTICAL_PROJECTS.length} guided projects{' '}
              <ArrowRight className="h-3.5 w-3.5" />
            </p>
          </Link>
        </div>
      </section>

      {/* Featured Projects Strip */}
      <section className="border-t border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                What You Will Actually Build
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Every project includes step-by-step checklists, common pitfalls, and a ready-to-import
                n8n file.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-600 hover:text-orange-700"
            >
              View all projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PRACTICAL_PROJECTS.slice(0, 3).map((project) => (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="rounded-2xl border border-slate-200 bg-[#FAF9F6] p-5 hover:border-slate-300 hover:bg-white transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold mb-2">
                    <span className="text-orange-600">{project.number}</span>
                    <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-slate-700">
                      {project.difficulty} • {project.estimatedTime}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{project.title}</h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{project.summary}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span className="inline-flex items-center gap-1 text-emerald-700">
                    <Download className="h-3.5 w-3.5" />
                    n8n JSON included
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-900">
                    Start <CheckCircle2 className="h-3.5 w-3.5 text-slate-400" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
