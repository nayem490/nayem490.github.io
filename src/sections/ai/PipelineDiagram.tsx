import { pipelines } from "../../data/ai";

export function PipelineDiagram() {
  return (
    <div className="card">
      <h3 className="card-title">Anatomy of a RAG pipeline</h3>
      {pipelines.map((pipeline) => (
        <div key={pipeline.title}>
          <h4 className="mb-3 mt-8 font-semibold text-signal">{pipeline.title}</h4>
          <ol className="pipe">
            {pipeline.steps.map((step) => (
              <li key={step.title} className="pipe-node">
                <p className="font-semibold text-white">{step.title}</p>
                <p className="mt-1 text-sm">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
