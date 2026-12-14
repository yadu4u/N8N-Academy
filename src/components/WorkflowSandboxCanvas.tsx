import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  FastForward,
  Play,
  RotateCcw,
  SkipForward,
} from 'lucide-react';
import { SANDBOX_FLOWS, type SandboxFlowPreset, type SandboxNodeDef } from '../data/sandboxFlows';
import { ROLE_META, RoleBadge } from './RoleBadge';
import { DataInspector } from './DataInspector';

function getInitialValues(flow: SandboxFlowPreset): Record<string, string | number> {
  const initial: Record<string, string | number> = {};
  for (const field of flow.inputs) {
    initial[field.key] = field.defaultValue;
  }
  return initial;
}

export function WorkflowSandboxCanvas() {
  const [selectedFlowId, setSelectedFlowId] = useState(SANDBOX_FLOWS[0].id);
  const flow = useMemo(
    () => SANDBOX_FLOWS.find((f) => f.id === selectedFlowId) ?? SANDBOX_FLOWS[0],
    [selectedFlowId]
  );

  const [inputsByFlow, setInputsByFlow] = useState<Record<string, Record<string, string | number>>>(
    () => {
      const map: Record<string, Record<string, string | number>> = {};
      for (const f of SANDBOX_FLOWS) {
        map[f.id] = getInitialValues(f);
      }
      return map;
    }
  );

  const currentInputs = inputsByFlow[flow.id] ?? getInitialValues(flow);
  const simulation = useMemo(() => flow.compute(currentInputs), [flow, currentInputs]);

  const [stepCursor, setStepCursor] = useState<number>(0);
  const [selectedNodeId, setSelectedNodeId] = useState<string>(flow.nodes[0].id);

  const handleSelectFlow = (nextId: string) => {
    const nextFlow = SANDBOX_FLOWS.find((f) => f.id === nextId) ?? SANDBOX_FLOWS[0];
    setSelectedFlowId(nextId);
    setStepCursor(0);
    setSelectedNodeId(nextFlow.nodes[0].id);
  };

  const handleInputChange = (key: string, value: string | number) => {
    setInputsByFlow((prev) => ({
      ...prev,
      [flow.id]: {
        ...(prev[flow.id] ?? getInitialValues(flow)),
        [key]: value,
      },
    }));
  };

  const handleStepNext = () => {
    const nextIdx = Math.min(stepCursor + 1, simulation.activePath.length - 1);
    setStepCursor(nextIdx);
    setSelectedNodeId(simulation.activePath[nextIdx]);
  };

  const handleRunAll = () => {
    const lastIdx = simulation.activePath.length - 1;
    setStepCursor(lastIdx);
    setSelectedNodeId(simulation.activePath[lastIdx]);
  };

  const handleReset = () => {
    setStepCursor(0);
    setSelectedNodeId(simulation.activePath[0]);
  };

  const activeNodeDef = flow.nodes.find((n) => n.id === selectedNodeId) ?? flow.nodes[0];
  const activeNodeResult = simulation.nodeData[activeNodeDef.id];
  const mainNodes = flow.nodes.filter((n) => !n.branch || n.branch === 'main');
  const branchNodes = flow.nodes.filter((n) => n.branch === 'true' || n.branch === 'false');

  const renderNodeCard = (node: SandboxNodeDef) => {
    const meta = ROLE_META[node.role];
    const Icon = meta.Icon;
    const activeIdxInPath = simulation.activePath.indexOf(node.id);
    const isReached = activeIdxInPath !== -1 && activeIdxInPath <= stepCursor;
    const isCurrent = simulation.activePath[stepCursor] === node.id;
    const isSelected = selectedNodeId === node.id;
    const isSkipped = simulation.skippedIds.includes(node.id);

    return (
      <button
        key={node.id}
        type="button"
        onClick={() => {
          setSelectedNodeId(node.id);
          if (activeIdxInPath !== -1) setStepCursor(activeIdxInPath);
        }}
        className={`w-full text-left rounded-2xl border bg-white p-4 transition relative ${
          isSelected
            ? `${meta.borderClass} ring-2 ${meta.ringClass} shadow-md`
            : isSkipped
              ? 'border-slate-200 bg-slate-50/70 opacity-65 hover:opacity-90'
              : 'border-slate-200 hover:border-slate-300 shadow-xs'
        }`}
      >
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2">
            <span className={`inline-flex rounded-lg p-1.5 ${meta.iconBgClass}`}>
              <Icon className="h-4 w-4" />
            </span>
            <RoleBadge role={node.role} />
          </div>

          {isCurrent && (
            <span className="rounded-full bg-orange-100 px-2 py-0.5 text-[11px] font-bold text-orange-700">
              Inspecting
            </span>
          )}
          {!isCurrent && isReached && (
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          )}
          {isSkipped && (
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-200 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
              <SkipForward className="h-3 w-3" />
              Skipped
            </span>
          )}
        </div>

        <p className="text-sm font-bold text-slate-900">{node.title}</p>
        <p className="text-[11px] font-mono text-slate-400 mt-0.5">{node.n8nType}</p>
        <p className="mt-2 text-xs text-slate-600 leading-relaxed">{node.plainSummary}</p>

        {node.branch === 'true' && (
          <span className="mt-2.5 inline-block rounded-md bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
            TRUE Path
          </span>
        )}
        {node.branch === 'false' && (
          <span className="mt-2.5 inline-block rounded-md bg-slate-100 border border-slate-200 px-2 py-0.5 text-[11px] font-bold text-slate-600">
            FALSE Path
          </span>
        )}
      </button>
    );
  };

  return (
    <div className="space-y-6">
      {/* Preset Flow Tabs */}
      <div className="grid sm:grid-cols-3 gap-3">
        {SANDBOX_FLOWS.map((preset) => {
          const active = preset.id === flow.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleSelectFlow(preset.id)}
              className={`text-left rounded-2xl border p-4 transition ${
                active
                  ? 'border-orange-400 bg-orange-50/70 ring-2 ring-orange-200 shadow-xs'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                  {preset.difficulty}
                </span>
                {active && (
                  <span className="rounded-full bg-orange-600 px-2 py-0.5 text-[10px] font-bold text-white">
                    Loaded
                  </span>
                )}
              </div>
              <p className="text-sm font-bold text-slate-900">{preset.name}</p>
              <p className="mt-1 text-xs text-slate-600 line-clamp-2">{preset.description}</p>
            </button>
          );
        })}
      </div>

      {/* Sample Input Editor + Controls */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              1. Tweak the Incoming Sample Data
            </h3>
            <p className="text-xs text-slate-500">
              Change any value below and watch how the workflow nodes and branches react.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleStepNext}
              disabled={stepCursor >= simulation.activePath.length - 1}
              className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-orange-700 disabled:opacity-40 transition"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Step Next ({stepCursor + 1}/{simulation.activePath.length})
            </button>
            <button
              type="button"
              onClick={handleRunAll}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition"
            >
              <FastForward className="h-3.5 w-3.5" />
              Run All
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          {flow.inputs.map((field) => (
            <label key={field.key} className="block text-xs font-semibold text-slate-600">
              {field.label}
              {field.type === 'select' && field.options ? (
                <select
                  value={String(currentInputs[field.key] ?? field.defaultValue)}
                  onChange={(e) => handleInputChange(field.key, e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                >
                  {field.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type}
                  value={currentInputs[field.key] ?? field.defaultValue}
                  onChange={(e) =>
                    handleInputChange(
                      field.key,
                      field.type === 'number' ? Number(e.target.value) : e.target.value
                    )
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                />
              )}
            </label>
          ))}
        </div>
      </div>

      {/* Interactive Canvas */}
      <div className="rounded-2xl border border-slate-200 p-5 sm:p-6 n8n-canvas-grid space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold text-slate-900">
            2. Interactive Workflow Canvas (Click Any Node to Inspect)
          </h3>
          {simulation.branchOutcome && (
            <span className="rounded-full bg-emerald-100 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-800">
              Current Decision: {simulation.branchOutcome.toUpperCase()} Branch Active
            </span>
          )}
        </div>

        <div className="flex flex-col lg:flex-row items-stretch gap-3">
          {mainNodes.map((node, idx) => (
            <div key={node.id} className="flex-1 flex flex-col lg:flex-row items-center gap-3">
              <div className="w-full">{renderNodeCard(node)}</div>
              {(idx < mainNodes.length - 1 || branchNodes.length > 0) && (
                <ArrowRight className="h-5 w-5 text-slate-400 shrink-0 rotate-90 lg:rotate-0" />
              )}
            </div>
          ))}

          {branchNodes.length > 0 && (
            <div className="flex-1 grid grid-cols-1 gap-3">
              {branchNodes.map((node) => renderNodeCard(node))}
            </div>
          )}
        </div>
      </div>

      {/* Node Inspector Panel */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Node Inspector
            </span>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              {activeNodeDef.title}
              <RoleBadge role={activeNodeDef.role} />
            </h3>
          </div>
          <p className="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700">
            {activeNodeResult?.statusNote}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <DataInspector
            title="Input Entering This Node"
            data={activeNodeResult?.input ?? null}
          />
          <DataInspector
            title="Output Leaving This Node"
            data={activeNodeResult?.output ?? null}
          />
        </div>
      </div>
    </div>
  );
}
