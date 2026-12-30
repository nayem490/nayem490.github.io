import { traceSteps } from "../../data/trace";
import { useSequence } from "../../hooks/useSequence";
import { cn } from "../../lib/cn";

export function RagTrace() {
  const { count, replay } = useSequence(traceSteps.length);
  return (
    <figure className="card min-w-0">
      <figcaption className="mb-6 flex items-center justify-between gap-3 border-b border-line-dark pb-4">
        <span className="font-semibold text-white">How a RAG request flows</span>
        <button type="button" onClick={replay} className="btn btn-secondary btn-sm">Replay</button>
      </figcaption>
      <ol>
        {traceSteps.map((step, i) => (
          <li key={step.title} className={cn("trace-step", i >= count && "is-waiting")}>
            <span className="trace-dot" aria-hidden="true" />
            <div className="trace-body">
              <p className="font-semibold text-white">{step.title}</p>
              <p className="text-sm">{step.description}</p>
              <code className="mt-1 block break-words font-mono text-xs text-signal">{step.code}</code>
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}
