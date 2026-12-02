import { useId } from 'react'

interface OptionGroupProps<T extends string> {
  /** The CSS property name, shown as the group's heading. */
  label: string
  options: readonly T[]
  value: T
  onChange: (value: T) => void
  /** Optional note under the heading, e.g. why the setting has no effect right now. */
  hint?: string
}

/**
 * A row of buttons where exactly one is chosen. Under the hood it's a set
 * of radio inputs in a <fieldset>, so keyboard users can Tab to the group
 * and use the arrow keys, and screen readers announce "flex-direction,
 * radio group, row, 1 of 4". Every property reuses it.
 */
export function OptionGroup<T extends string>({ label, options, value, onChange, hint }: OptionGroupProps<T>) {
  const name = useId()
  const hintId = `${name}-hint`

  return (
    <fieldset
      className="option-group"
      // Screen readers read the hint along with the group's name.
      aria-describedby={hint ? hintId : undefined}
    >
      <legend>{label}</legend>
      {hint && (
        <p id={hintId} className="option-group__hint">
          {hint}
        </p>
      )}
      <div className="option-group__options">
        {options.map((option) => (
          <label key={option} className="option-group__option">
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
