import { useState } from 'react';
import { Code2, LayoutGrid } from 'lucide-react';

interface DataInspectorProps {
  title: string;
  data: Record<string, unknown> | null;
  emptyMessage?: string;
}

function formatReadableKey(key: string): string {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/_/g, ' ')
    .replace(/^\w/, (c) => c.toUpperCase())
    .trim();
}

function renderValue(val: unknown): string {
  if (val === null || val === undefined) return '—';
  if (typeof val === 'boolean') return val ? 'Yes (true)' : 'No (false)';
  if (typeof val === 'object') return JSON.stringify(val);
  return String(val);
}

export function DataInspector({
  title,
  data,
  emptyMessage = 'This is the starting Trigger—no earlier data enters here.',
}: DataInspectorProps) {
  const [viewMode, setViewMode] = useState<'card' | 'json'>('card');

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-3.5 py-2.5">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
          {title}
        </span>
        {data && (
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setViewMode('card')}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium transition ${
                viewMode === 'card'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="h-3 w-3" />
              Human Card
            </button>
            <button
              type="button"
              onClick={() => setViewMode('json')}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium transition ${
                viewMode === 'json'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Code2 className="h-3 w-3" />
              n8n JSON
            </button>
          </div>
        )}
      </div>

      <div className="p-3.5">
        {!data ? (
          <p className="text-sm text-slate-500 italic">{emptyMessage}</p>
        ) : viewMode === 'card' ? (
          <div className="space-y-2">
            {Object.entries(data).map(([key, value]) => (
              <div
                key={key}
                className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 rounded-lg bg-slate-50 px-3 py-2 border border-slate-100"
              >
                <span className="text-xs font-semibold text-slate-500">
                  {formatReadableKey(key)}
                  <span className="ml-1.5 font-mono text-[11px] font-normal text-slate-400">
                    ({key})
                  </span>
                </span>
                <span className="text-sm font-medium text-slate-800 sm:text-right break-words max-w-[260px]">
                  {renderValue(value)}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <pre className="overflow-x-auto rounded-lg bg-slate-900 p-3 text-xs leading-relaxed text-emerald-300 font-mono">
            {JSON.stringify(data, null, 2)}
          </pre>
        )}
      </div>
    </div>
  );
}
