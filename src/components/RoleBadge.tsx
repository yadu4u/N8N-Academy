import type { NodeRole } from '../data/foundations';
import { Bolt, GitBranch, Sparkles, Workflow } from 'lucide-react';

export const ROLE_META: Record<
  NodeRole,
  {
    label: string;
    badgeClass: string;
    borderClass: string;
    iconBgClass: string;
    ringClass: string;
    Icon: typeof Bolt;
  }
> = {
  trigger: {
    label: 'Trigger',
    badgeClass: 'bg-orange-100 text-orange-800 border-orange-200',
    borderClass: 'border-orange-300',
    iconBgClass: 'bg-orange-500 text-white',
    ringClass: 'ring-orange-300',
    Icon: Bolt,
  },
  action: {
    label: 'Action',
    badgeClass: 'bg-blue-100 text-blue-800 border-blue-200',
    borderClass: 'border-blue-300',
    iconBgClass: 'bg-blue-600 text-white',
    ringClass: 'ring-blue-300',
    Icon: Workflow,
  },
  logic: {
    label: 'Logic',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    borderClass: 'border-emerald-300',
    iconBgClass: 'bg-emerald-600 text-white',
    ringClass: 'ring-emerald-300',
    Icon: GitBranch,
  },
  ai: {
    label: 'AI / Smart',
    badgeClass: 'bg-violet-100 text-violet-800 border-violet-200',
    borderClass: 'border-violet-300',
    iconBgClass: 'bg-violet-600 text-white',
    ringClass: 'ring-violet-300',
    Icon: Sparkles,
  },
};

export function RoleBadge({ role }: { role: NodeRole }) {
  const meta = ROLE_META[role];
  const Icon = meta.Icon;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${meta.badgeClass}`}
    >
      <Icon className="h-3 w-3" />
      {meta.label}
    </span>
  );
}
