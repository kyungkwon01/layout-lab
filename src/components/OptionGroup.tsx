import { useId } from 'react'

interface OptionGroupProps<T extends string> {
  /** The CSS property name, shown as the group's heading. */
  label: string
  options: readonly T[]
  value: T
  onChange: (value: T) => void
}

/**
 * A row of buttons where exactly one is chosen. Under the hood it's a set
 * of radio inputs in a <fieldset>, so keyboard users can Tab to the group
 * and use the arrow keys, and screen readers announce "flex-direction,
 * radio group, row, 1 of 4". Every future property can reuse it.
 */
export function OptionGroup<T extends string>({ label, options, value, onChange }: OptionGroupProps<T>) {
  const name = useId()

  return (
    <fieldset className="option-group">
      <legend>{label}</legend>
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
