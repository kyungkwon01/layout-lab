import { PRESETS, type Layout } from '../flex'

interface PresetsProps {
  onApply: (layout: Layout) => void
  onResetAll: () => void
}

/** One-click starting points for real layouts, plus a way back to the defaults. */
export function Presets({ onApply, onResetAll }: PresetsProps) {
  return (
    <section className="presets" aria-labelledby="presets-heading">
      <div className="presets__header">
        <h2 id="presets-heading">Start from a pattern</h2>
        <button type="button" className="button-quiet" onClick={onResetAll}>
          Reset all
        </button>
      </div>
      <ul className="presets__list">
        {PRESETS.map((preset) => (
          <li key={preset.name}>
            {/* The name and description together make the button's accessible name. */}
            <button type="button" className="preset" onClick={() => onApply(preset)}>
              <span className="preset__name">{preset.name}</span>
              <span className="preset__description">{preset.description}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
