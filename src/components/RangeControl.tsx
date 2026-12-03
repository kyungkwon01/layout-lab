import { useId } from 'react'

interface RangeControlProps {
  /** Shown as the control's label, e.g. a CSS property name. */
  label: string
  value: number
  min: number
  max: number
  step: number
  /** Unit shown after the number, e.g. "px". Leave out for plain counts. */
  unit?: string
  /** Custom text for the value, e.g. to show a word like "auto". Replaces value + unit. */
  formatValue?: (value: number) => string
  onChange: (value: number) => void
}

/**
 * A native slider with the current value shown next to its label. A native
 * <input type="range"> works with arrow keys, Page Up/Down and Home/End for
 * free. `aria-valuetext` makes screen readers say "8 px" instead of just "8".
 */
export function RangeControl({ label, value, min, max, step, unit = '', formatValue, onChange }: RangeControlProps) {
  const id = useId()
  const shown = formatValue ? formatValue(value) : `${value}${unit}`
  const spoken = formatValue ? shown : unit ? `${value} ${unit}` : String(value)

  return (
    <div className="range-control">
      <div className="range-control__header">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id}>{shown}</output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={spoken}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  )
}
