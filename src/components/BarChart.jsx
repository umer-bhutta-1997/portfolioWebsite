import { useState } from "react";

// Horizontal bars with every value written out, so nothing depends on colour or hovering.
export default function BarChart({ title, note, rows, views, format }) {
  const [view, setView] = useState(views[0]);
  // One scale for all views, so switching between them compares like with like.
  const max = Math.max(...rows.flatMap((row) => views.map(({ key }) => row[key])));

  return (
    <figure className="m-0">
      <figcaption className="text-sm font-semibold text-gray-200 mb-3">{title}</figcaption>
      {views.length > 1 && (
        <div role="group" aria-label="Choose a task" className="flex flex-wrap gap-2 mb-4">
          {views.map((option) => (
            <button
              key={option.key}
              type="button"
              aria-pressed={option.key === view.key}
              onClick={() => setView(option)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                option.key === view.key
                  ? "bg-white text-black border-white"
                  : "text-gray-300 border-white/15 hover:border-white/40"
              }`}
            >
              {option.name}
            </button>
          ))}
        </div>
      )}
      <ul className="flex flex-col gap-3">
        {rows.map((row) => (
          <li key={row.label}>
            <div className="flex justify-between gap-4 text-sm mb-1">
              <span className={row.highlight ? "text-white font-semibold" : "text-gray-300"}>{row.label}</span>
              <span className="text-white font-semibold tabular-nums">{format(row[view.key])}</span>
            </div>
            <div aria-hidden="true" className="h-2.5">
              <div
                className="h-full transition-[width] duration-500 motion-reduce:transition-none"
                style={{
                  width: `${(row[view.key] / max) * 100}%`,
                  minWidth: 3,
                  background: row.highlight ? "#338ced" : "#6b7280",
                  borderRadius: "0 4px 4px 0",
                }}
              />
            </div>
          </li>
        ))}
      </ul>
      {note && <p className="text-xs text-gray-400 leading-relaxed mt-4">{note}</p>}
    </figure>
  );
}
