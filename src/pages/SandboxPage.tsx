import { WorkflowSandboxCanvas } from '../components/WorkflowSandboxCanvas';

export function SandboxPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-6">
      <div className="max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
          Interactive Simulator
        </span>
        <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
          Practice Reading & Running Workflows Safely
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600">
          Pick a real-world template, edit the sample customer inputs, and click{' '}
          <strong>Step Next</strong> to see how data cards transform at every node—zero setup
          required.
        </p>
      </div>

      <WorkflowSandboxCanvas />
    </div>
  );
}
