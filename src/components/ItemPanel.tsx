import {
  ALIGN_SELFS,
  basisToSlider,
  FLEX_BASIS_RANGE,
  FLEX_GROW_RANGE,
  FLEX_SHRINK_RANGE,
  formatBasis,
  ORDER_RANGE,
  sliderToBasis,
  type AlignItems,
  type ItemSettings,
} from '../flex'
import { OptionGroup } from './OptionGroup'
import { RangeControl } from './RangeControl'

interface ItemPanelProps {
  /** The selected box number, or null when no box is selected. */
  itemNumber: number | null
  settings: ItemSettings
  /** The container's align-items, which align-self: auto follows. */
  containerAlignItems: AlignItems
  onChange: (settings: ItemSettings) => void
  /** Puts this box back to the default settings. */
  onReset: () => void
  onDone: () => void
}

/** Settings for the one box the user picked in the preview. */
export function ItemPanel({ itemNumber, settings, containerAlignItems, onChange, onReset, onDone }: ItemPanelProps) {
  return (
    <div className="item-panel">
      <h2>Box settings</h2>
      {itemNumber === null ? (
        <p>Click a box in the preview to give it its own settings.</p>
      ) : (
        <>
          <div className="item-panel__header">
            <p>
              Editing <code>.item-{itemNumber}</code>
            </p>
            <div className="item-panel__actions">
              <button type="button" className="button-quiet" onClick={onReset}>
                Reset box
              </button>
              <button type="button" className="button-quiet" onClick={onDone}>
                Done
              </button>
            </div>
          </div>

          {/* Same order as the `flex` shorthand: grow, shrink, basis. */}
          <RangeControl
            label="flex-grow"
            value={settings.grow}
            {...FLEX_GROW_RANGE}
            onChange={(grow) => onChange({ ...settings, grow })}
          />
          <RangeControl
            label="flex-shrink"
            value={settings.shrink}
            {...FLEX_SHRINK_RANGE}
            onChange={(shrink) => onChange({ ...settings, shrink })}
          />
          <RangeControl
            label="flex-basis"
            value={basisToSlider(settings.basis)}
            min={FLEX_BASIS_RANGE.min - FLEX_BASIS_RANGE.step}
            max={FLEX_BASIS_RANGE.max}
            step={FLEX_BASIS_RANGE.step}
            formatValue={(position) => formatBasis(sliderToBasis(position))}
            onChange={(position) => onChange({ ...settings, basis: sliderToBasis(position) })}
          />
          <p className="item-panel__hint">
            flex-shrink only matters when the boxes don’t fit on one line. To see it, keep flex-wrap at nowrap and
            give a few boxes a large flex-basis.
          </p>

          <RangeControl
            label="order"
            value={settings.order}
            {...ORDER_RANGE}
            onChange={(order) => onChange({ ...settings, order })}
          />
          <p className="item-panel__hint">
            order only moves the box on screen. Tab order and screen readers still follow the HTML, so don’t use it
            to reorder content that people read in sequence.
          </p>

          <OptionGroup
            label="align-self"
            options={ALIGN_SELFS}
            value={settings.alignSelf}
            onChange={(alignSelf) => onChange({ ...settings, alignSelf })}
            hint={`auto follows the container’s align-items (now ${containerAlignItems}).`}
          />
        </>
      )}
    </div>
  )
}
