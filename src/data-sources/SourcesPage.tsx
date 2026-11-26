import { useEffect, useState } from "react";
import { addSampleSource, readAddedSources, sources, type Source } from "./sampleSources";
import "./source-catalog.css";

export function SourcesPage() {
  const [addedSources, setAddedSources] = useState(readAddedSources);

  useEffect(() => {
    function refreshSources() {
      setAddedSources(readAddedSources());
    }

    window.addEventListener("pageshow", refreshSources);
    return () => window.removeEventListener("pageshow", refreshSources);
  }, []);

  function addSource(source: Source) {
    if (!source.available) return;
    addSampleSource(source.id);
    setAddedSources(readAddedSources());
  }

  return (
    <>
      <div className="dashboard-intro">
        <h1>מקורות מידע</h1>
      </div>
      <ul className="source-catalog" role="list">
        {sources.map((source) => (
          <SourceCard
            key={source.id}
            source={source}
            added={source.available && addedSources.has(source.id)}
            onAdd={() => addSource(source)}
          />
        ))}
      </ul>
    </>
  );
}

function getSourceStatus(available: boolean, added: boolean) {
  if (!available) return "בהמשך";
  return added ? "הדוח נוסף" : "טרם נוסף";
}

function SourceCard(
  { source, added, onAdd }: { source: Source; added: boolean; onAdd: () => void },
) {
  return (
    <li className="source-card">
      <div className="source-description">
        <h2>{source.title}</h2>
        <p>{source.description}</p>
      </div>
      <div className="source-actions">
        <p className="source-status" role="status">{getSourceStatus(source.available, added)}</p>
        {source.available && !added && (
          <button
            type="button"
            aria-label={`הוספת דוח: ${source.title}`}
            onClick={onAdd}
          >
            הוספת דוח
          </button>
        )}
      </div>
    </li>
  );
}
