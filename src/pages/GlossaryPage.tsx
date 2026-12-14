import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { GLOSSARY_ENTRIES, type GlossaryEntry } from '../data/glossary';

const CATEGORIES: ('All' | GlossaryEntry['category'])[] = [
  'All',
  'Core Building Blocks',
  'Data & Mapping',
  'Logic & Flow',
  'Connecting Apps',
];

export function GlossaryPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | GlossaryEntry['category']>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ENTRIES.filter((entry) => {
      const matchesCat = category === 'All' || entry.category === category;
      const matchesText =
        !q ||
        entry.term.toLowerCase().includes(q) ||
        entry.plainDefinition.toLowerCase().includes(q) ||
        entry.analogy.toLowerCase().includes(q);
      return matchesCat && matchesText;
    });
  }, [query, category]);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-8">
      <div className="max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
          Zero-Jargon Dictionary
        </span>
        <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
          Plain-English n8n Glossary
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600">
          See a confusing word inside n8n? Look it up here for a one-sentence human definition, a
          real-world metaphor, and where to spot it on screen.
        </p>
      </div>

      {/* Search + Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative w-full md:max-w-sm">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search terms (e.g., webhook, JSON, pin)..."
            className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-300"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                category === cat
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          No glossary terms matched “{query}”. Try clearing your search filter.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((item) => (
            <div
              key={item.term}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-extrabold text-slate-900">{item.term}</h2>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                  {item.category}
                </span>
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">{item.plainDefinition}</p>
              <div className="rounded-xl bg-amber-50/70 border border-amber-200/80 px-3.5 py-2.5 text-xs text-amber-950">
                <strong>Everyday Analogy:</strong> {item.analogy}
              </div>
              <p className="text-xs text-slate-500">
                <strong className="text-slate-700">Where in n8n:</strong> {item.whereInN8n}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
