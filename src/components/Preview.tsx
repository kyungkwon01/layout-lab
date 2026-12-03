import { axes, getItemSettings, type AxisInfo, type FlexSettings, type ItemSettingsMap } from '../flex'

interface PreviewProps {
  settings: FlexSettings
  itemCount: number
  items: ItemSettingsMap
  /** The box being edited, or null. */
  selected: number | null
  onSelect: (itemNumber: number | null) => void
}

export function Preview({ settings, itemCount, items, selected, onSelect }: PreviewProps) {
  // [1, 2, 3, ...] up to itemCount
  const itemNumbers = Array.from({ length: itemCount }, (_, i) => i + 1)
  const { x, y } = axes(settings)

  return (
    <section className="preview" aria-label="Preview">
      <div className="preview__frame">
        <AxisArrow orientation="x" info={x} />
        <AxisArrow orientation="y" info={y} />
        <div
          className="preview__container"
          style={{
            display: 'flex',
            flexDirection: settings.direction,
            flexWrap: settings.wrap,
            justifyContent: settings.justifyContent,
            alignItems: settings.alignItems,
            alignContent: settings.alignContent,
            gap: settings.gap,
          }}
        >
          {itemNumbers.map((itemNumber) => {
            const item = getItemSettings(items, itemNumber)
            const isSelected = selected === itemNumber

            return (
              // Each box is a real button, so it can be reached with Tab and
              // chosen with Enter or Space. aria-pressed tells screen readers
              // which box is selected. Clicking the selected box deselects it.
              <button
                key={itemNumber}
                type="button"
                className={`preview__item${isSelected ? ' preview__item--selected' : ''}`}
                style={{
                  flexGrow: item.grow,
                  flexShrink: item.shrink,
                  flexBasis: item.basis,
                  order: item.order,
                  alignSelf: item.alignSelf,
                }}
                aria-label={`Box ${itemNumber}`}
                aria-pressed={isSelected}
                onClick={() => onSelect(isSelected ? null : itemNumber)}
              >
                {itemNumber}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

interface AxisArrowProps {
  /** x runs along the top of the preview, y down its left side. */
  orientation: 'x' | 'y'
  info: AxisInfo
}

/**
 * An arrow beside the preview naming the axis that runs that way and
 * pointing the way it flows. role="img" with a label lets screen readers
 * hear it as one thing, e.g. "main axis, left to right".
 */
function AxisArrow({ orientation, info }: AxisArrowProps) {
  const name = `${info.axis} axis`
  const way =
    orientation === 'x'
      ? info.reversed
        ? 'right to left'
        : 'left to right'
      : info.reversed
        ? 'bottom to top'
        : 'top to bottom'

  return (
    <div
      role="img"
      aria-label={`${name}, ${way}`}
      className={`axis axis--${orientation} axis--${info.axis}${info.reversed ? ' axis--reversed' : ''}`}
    >
      <span className="axis__label">{name}</span>
      <span className="axis__line" />
    </div>
  )
}
