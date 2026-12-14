import { useState } from 'react';
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  Clock,
  Layers,
  Mail,
  MousePointerClick,
  Plus,
  Send,
  Utensils,
} from 'lucide-react';
import type { PlaygroundKind } from '../data/foundations';
import { DataInspector } from './DataInspector';

export function FoundationPlayground({ kind }: { kind: PlaygroundKind }) {
  switch (kind) {
    case 'trigger-picker':
      return <TriggerPickerLab />;
    case 'card-vs-json':
      return <CardVsJsonLab />;
    case 'field-mapper':
      return <FieldMapperLab />;
    case 'if-router':
      return <IfRouterLab />;
    case 'item-looper':
      return <ItemLooperLab />;
    case 'api-waiter':
      return <ApiWaiterLab />;
  }
}

function TriggerPickerLab() {
  const scenarios = [
    {
      id: 's1',
      prompt: '"Send me a weather & task summary every weekday at 8:00 AM."',
      correct: 'Schedule Trigger',
      why: 'Schedule Trigger works like a recurring alarm clock.',
    },
    {
      id: 's2',
      prompt: '"Notify Slack the instant someone submits my website contact form."',
      correct: 'Form / Webhook Trigger',
      why: 'A Form or Webhook acts like a doorbell that rings immediately on submission.',
    },
    {
      id: 's3',
      prompt: '"Watch my Gmail inbox and save PDF receipts whenever one arrives."',
      correct: 'App Event Trigger',
      why: 'App Triggers (like Gmail Trigger) watch a specific app for new activity.',
    },
  ];
  const choices = ['Schedule Trigger', 'Form / Webhook Trigger', 'App Event Trigger'];
  const [picks, setPicks] = useState<Record<string, string>>({});

  return (
    <div className="rounded-2xl border border-orange-200 bg-orange-50/40 p-5 space-y-4">
      <div className="flex items-center gap-2">
        <Clock className="h-4 w-4 text-orange-600" />
        <h4 className="text-sm font-bold text-slate-900">
          Interactive Lab: Pick the Right Starting Trigger
        </h4>
      </div>
      <div className="space-y-3">
        {scenarios.map((s) => {
          const picked = picks[s.id];
          const isRight = picked === s.correct;
          return (
            <div key={s.id} className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2.5">
              <p className="text-sm font-medium text-slate-800">{s.prompt}</p>
              <div className="flex flex-wrap gap-2">
                {choices.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setPicks((prev) => ({ ...prev, [s.id]: c }))}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      picked === c
                        ? c === s.correct
                          ? 'border-emerald-400 bg-emerald-50 text-emerald-800'
                          : 'border-rose-300 bg-rose-50 text-rose-800'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
              {picked && (
                <p
                  className={`text-xs ${
                    isRight ? 'text-emerald-700 font-medium' : 'text-amber-800'
                  }`}
                >
                  {isRight ? `Spot on! ${s.why}` : `Not quite—try another! Hint: ${s.why}`}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CardVsJsonLab() {
  const [name, setName] = useState('Priya Nair');
  const [plan, setPlan] = useState('Pro Plan');
  const [budget, setBudget] = useState(1200);

  const sampleRecord = {
    firstName: name,
    selectedPlan: plan,
    monthlyBudgetUSD: budget,
    wantsOnboardingCall: true,
  };

  return (
    <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-5 space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h4 className="text-sm font-bold text-slate-900">
          Interactive Lab: Edit the Customer Details & Toggle Card vs. JSON
        </h4>
      </div>
      <div className="grid sm:grid-cols-3 gap-3">
        <label className="block text-xs font-semibold text-slate-600">
          Customer Name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-900"
          />
        </label>
        <label className="block text-xs font-semibold text-slate-600">
          Plan
          <select
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-900"
          >
            <option>Starter Plan</option>
            <option>Pro Plan</option>
            <option>Team Plan</option>
          </select>
        </label>
        <label className="block text-xs font-semibold text-slate-600">
          Budget ($)
          <input
            type="number"
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value) || 0)}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-900"
          />
        </label>
      </div>
      <DataInspector title="Live Data Card Passing to Next Node" data={sampleRecord} />
    </div>
  );
}

function FieldMapperLab() {
  const sampleLead = {
    firstName: 'Marcus',
    company: 'Northstar Bakery',
    city: 'Seattle',
  };

  const [template, setTemplate] = useState(
    'Hi {{firstName}}, excited to help {{company}} in {{city}}!'
  );

  const insertPill = (field: string) => {
    setTemplate((prev) => `${prev}${prev.endsWith(' ') || prev === '' ? '' : ' '}{{${field}}}`);
  };

  const renderedPreview = template
    .replaceAll('{{firstName}}', sampleLead.firstName)
    .replaceAll('{{company}}', sampleLead.company)
    .replaceAll('{{city}}', sampleLead.city);

  return (
    <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-5 space-y-4">
      <div className="flex items-center gap-2">
        <MousePointerClick className="h-4 w-4 text-blue-600" />
        <h4 className="text-sm font-bold text-slate-900">
          Interactive Lab: Click Input Pills to Build a Mail-Merge Message
        </h4>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            1. Click a field from Step 1 (Input)
          </p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(sampleLead).map(([key, val]) => (
              <button
                key={key}
                type="button"
                onClick={() => insertPill(key)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 transition"
              >
                <Plus className="h-3 w-3" />
                <span>{key}</span>
                <span className="text-emerald-600 font-normal">({val})</span>
              </button>
            ))}
          </div>
          <label className="block pt-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            2. Your Email Body Template (with Expression Pills)
            <textarea
              rows={3}
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 p-2.5 text-sm font-mono text-slate-800"
            />
          </label>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3.5 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              3. What the Customer Actually Receives
            </p>
            <div className="rounded-lg bg-slate-900 p-3.5 text-sm text-white leading-relaxed">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-2">
                <Mail className="h-3.5 w-3.5 text-orange-400" />
                <span>Rendered Preview</span>
              </div>
              {renderedPreview}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setTemplate('Hi {{firstName}}, excited to help {{company}} in {{city}}!')}
            className="mt-3 self-start text-xs font-medium text-blue-600 hover:underline"
          >
            Reset sample template
          </button>
        </div>
      </div>
    </div>
  );
}

function IfRouterLab() {
  const [amount, setAmount] = useState(1400);
  const [isUrgent, setIsUrgent] = useState(true);
  const isVip = amount >= 1000 || isUrgent;

  return (
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5 space-y-4">
      <h4 className="text-sm font-bold text-slate-900">
        Interactive Lab: Watch the IF Node Route Traffic Live
      </h4>
      <p className="text-xs text-slate-600">
        Rule: Route to <strong>TRUE (VIP Alert)</strong> if Order &gt;= $1,000 OR marked Urgent.
      </p>

      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-white p-3.5">
        <label className="text-xs font-semibold text-slate-700 flex items-center gap-2">
          Order Value ($):
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value) || 0)}
            className="w-24 rounded-lg border border-slate-300 px-2.5 py-1 text-sm"
          />
        </label>
        <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={isUrgent}
            onChange={(e) => setIsUrgent(e.target.checked)}
            className="h-4 w-4 accent-emerald-600"
          />
          Marked Urgent?
        </label>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div
          className={`rounded-xl border p-3.5 transition ${
            isVip
              ? 'border-emerald-400 bg-emerald-50 ring-2 ring-emerald-200'
              : 'border-slate-200 bg-white opacity-50'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-emerald-700">TRUE Branch</span>
            {isVip && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
          </div>
          <p className="mt-1 text-sm font-semibold text-slate-900">Instant Slack Ping to Team</p>
          <p className="text-xs text-slate-600">
            {isVip ? 'ACTIVE: This item took the True wire.' : 'Idle for this input.'}
          </p>
        </div>

        <div
          className={`rounded-xl border p-3.5 transition ${
            !isVip
              ? 'border-emerald-400 bg-emerald-50 ring-2 ring-emerald-200'
              : 'border-slate-200 bg-white opacity-50'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-slate-600">FALSE Branch</span>
            {!isVip && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
          </div>
          <p className="mt-1 text-sm font-semibold text-slate-900">Quietly Log in Spreadsheet</p>
          <p className="text-xs text-slate-600">
            {!isVip ? 'ACTIVE: This item took the False wire.' : 'Idle for this input.'}
          </p>
        </div>
      </div>
    </div>
  );
}

function ItemLooperLab() {
  const [mode, setMode] = useState<'single' | 'multi' | 'aggregate'>('multi');
  const invoices = [
    { client: 'Oak Cafe', amount: '$120' },
    { client: 'Lumen Yoga', amount: '$340' },
    { client: 'Pixel Print', amount: '$95' },
  ];

  return (
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5 space-y-4">
      <div className="flex items-center gap-2">
        <Layers className="h-4 w-4 text-emerald-600" />
        <h4 className="text-sm font-bold text-slate-900">
          Interactive Lab: See How n8n Handles 1 vs. 3 Items
        </h4>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode('single')}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition ${
            mode === 'single'
              ? 'bg-slate-900 text-white border-slate-900'
              : 'bg-white text-slate-700 border-slate-200'
          }`}
        >
          1 Item Input
        </button>
        <button
          type="button"
          onClick={() => setMode('multi')}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition ${
            mode === 'multi'
              ? 'bg-slate-900 text-white border-slate-900'
              : 'bg-white text-slate-700 border-slate-200'
          }`}
        >
          3 Items (Auto Loop)
        </button>
        <button
          type="button"
          onClick={() => setMode('aggregate')}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition ${
            mode === 'aggregate'
              ? 'bg-slate-900 text-white border-slate-900'
              : 'bg-white text-slate-700 border-slate-200'
          }`}
        >
          3 Items + Aggregate Node
        </button>
      </div>

      <div className="grid sm:grid-cols-3 gap-3 items-center rounded-xl border border-slate-200 bg-white p-4">
        <div>
          <p className="text-xs font-bold uppercase text-slate-500 mb-2">Cards Entering Email Node</p>
          <div className="space-y-1.5">
            {(mode === 'single' ? invoices.slice(0, 1) : invoices).map((inv) => (
              <div
                key={inv.client}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-800"
              >
                {inv.client} — {inv.amount}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center text-center py-2">
          <ArrowRight className="h-5 w-5 text-emerald-600 mb-1" />
          <span className="text-xs font-semibold text-slate-700">
            {mode === 'aggregate' ? 'Aggregate -> 1 Bundle' : 'Send Email Node'}
          </span>
        </div>

        <div className="rounded-lg bg-slate-900 p-3 text-white">
          <p className="text-xs text-slate-400">Result:</p>
          <p className="mt-1 text-sm font-bold text-emerald-300">
            {mode === 'single' && '1 email sent'}
            {mode === 'multi' && '3 separate emails sent automatically!'}
            {mode === 'aggregate' && '1 combined digest email sent listing all 3 clients!'}
          </p>
        </div>
      </div>
    </div>
  );
}

function ApiWaiterLab() {
  const [tab, setTab] = useState<'api' | 'webhook'>('api');
  const [step, setStep] = useState(0);

  const steps =
    tab === 'api'
      ? [
          '1. Your n8n workflow asks the "Waiter" (HTTP Request): "Get today’s weather in Austin."',
          '2. The Weather Kitchen looks up the forecast and hands back a clean JSON index card.',
          '3. Your workflow reads `71°F` from the card and emails your morning briefing!',
        ]
      : [
          '1. You paste your n8n Webhook URL into Stripe/Typeform (like installing a doorbell).',
          '2. Hours later, a customer submits the form. Typeform rings your Webhook URL instantly!',
          '3. n8n wakes up immediately with the customer’s card—zero wasted checking!',
        ];

  return (
    <div className="rounded-2xl border border-violet-200 bg-violet-50/40 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-bold text-slate-900">
          Interactive Lab: Restaurant Waiter (API) vs. Doorbell (Webhook)
        </h4>
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs">
          <button
            type="button"
            onClick={() => {
              setTab('api');
              setStep(0);
            }}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-semibold ${
              tab === 'api' ? 'bg-violet-600 text-white' : 'text-slate-600'
            }`}
          >
            <Utensils className="h-3 w-3" />
            API (Waiter)
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('webhook');
              setStep(0);
            }}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-semibold ${
              tab === 'webhook' ? 'bg-violet-600 text-white' : 'text-slate-600'
            }`}
          >
            <Bell className="h-3 w-3" />
            Webhook (Doorbell)
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
        <div className="space-y-2">
          {steps.map((text, idx) => (
            <div
              key={text}
              className={`rounded-lg border px-3 py-2 text-xs sm:text-sm transition ${
                idx <= step
                  ? 'border-violet-300 bg-violet-50 text-slate-900 font-medium'
                  : 'border-slate-100 bg-slate-50 text-slate-400'
              }`}
            >
              {text}
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % steps.length)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-violet-700 transition"
        >
          <Send className="h-3.5 w-3.5" />
          {step < steps.length - 1 ? 'Next Step' : 'Replay Analogy'}
        </button>
      </div>
    </div>
  );
}
