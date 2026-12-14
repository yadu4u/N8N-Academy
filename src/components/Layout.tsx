import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { BookOpen, FlaskConical, FolderKanban, Menu, Sparkles, Workflow, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import type { LearningProgress } from '../hooks/useProgress';
import { FOUNDATION_MODULES } from '../data/foundations';
import { PRACTICAL_PROJECTS } from '../data/projects';

interface LayoutProps {
  children: ReactNode;
  progress: LearningProgress;
  pageTitle?: string;
}

const NAV_ITEMS = [
  { to: '/learn', label: 'Foundations', Icon: BookOpen },
  { to: '/sandbox', label: 'Visual Sandbox', Icon: FlaskConical },
  { to: '/projects', label: 'Practical Projects', Icon: FolderKanban },
  { to: '/glossary', label: 'Plain Glossary', Icon: Sparkles },
];

export function Layout({ children, progress, pageTitle }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.title = pageTitle
      ? `${pageTitle} | ${SITE_CONFIG.siteName}`
      : `${SITE_CONFIG.siteName} — ${SITE_CONFIG.tagline}`;
  }, [pageTitle]);

  const totalMilestones = FOUNDATION_MODULES.length + PRACTICAL_PROJECTS.length;
  const completedMilestones =
    progress.completedModules.length + progress.completedProjects.length;
  const pct = Math.round((completedMilestones / totalMilestones) * 100);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#FAF9F6]/90 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 group">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-orange-600 text-white shadow-xs group-hover:bg-orange-700 transition">
              <Workflow className="h-5 w-5" />
            </span>
            <div>
              <span className="text-lg font-extrabold tracking-tight text-slate-900 block leading-none">
                {SITE_CONFIG.siteName}
              </span>
              <span className="text-[11px] font-medium text-slate-500">
                n8n for Non-Tech Builders
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map(({ to, label, Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div
              className="hidden sm:flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
              title={`${completedMilestones} of ${totalMilestones} modules & projects completed`}
            >
              <span className="text-slate-500">Progress</span>
              <div className="h-2 w-16 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="text-emerald-700">{pct}%</span>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="md:hidden rounded-xl border border-slate-200 bg-white p-2 text-slate-700"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
            {NAV_ITEMS.map(({ to, label, Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold ${
                    isActive ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-slate-200 bg-white mt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-slate-900">{SITE_CONFIG.siteName}</p>
            <p className="text-xs text-slate-500 mt-0.5">{SITE_CONFIG.footerNote}</p>
          </div>
          <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-600">
            <Link to="/learn" className="hover:text-slate-900">
              Foundations
            </Link>
            <Link to="/sandbox" className="hover:text-slate-900">
              Sandbox
            </Link>
            <Link to="/projects" className="hover:text-slate-900">
              Projects
            </Link>
            <Link to="/glossary" className="hover:text-slate-900">
              Glossary
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
