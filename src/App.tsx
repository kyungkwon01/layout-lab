import { useState } from 'react'
import { CssOutput } from './components/CssOutput'
import { ItemPanel } from './components/ItemPanel'
import { OptionGroup } from './components/OptionGroup'
import { Presets } from './components/Presets'
import { Preview } from './components/Preview'
import { RangeControl } from './components/RangeControl'
import {
  ALIGN_CONTENTS,
  ALIGN_ITEMS,
  alignContentApplies,
  DEFAULT_LAYOUT,
  FLEX_DIRECTIONS,
  FLEX_WRAPS,
  GAP_RANGE,
  getItemSettings,
  ITEM_COUNT_RANGE,
  JUSTIFY_CONTENTS,
  toCss,
  type FlexSettings,
  type ItemSettingsMap,
  type Layout,
} from './flex'

export default function App() {
  // One state object holds every container setting. The preview and the
  // CSS are both calculated from state, so they can never disagree.
  const [settings, setSettings] = useState<FlexSettings>(DEFAULT_LAYOUT.settings)
  // Kept separate on purpose: the number of boxes isn't CSS.
  const [itemCount, setItemCount] = useState(DEFAULT_LAYOUT.itemCount)
  // Settings for individual boxes, keyed by box number.
  const [items, setItems] = useState<ItemSettingsMap>(DEFAULT_LAYOUT.items)
  const [selectedItem, setSelectedItem] = useState<number | null>(null)

  // If the item count drops below the selected box, that box is gone, so
  // treat it as unselected. Derived here rather than synced with an effect.
  const selected = selectedItem !== null && selectedItem <= itemCount ? selectedItem : null

  /** Replaces everything at once: used by the presets and by Reset all. */
  function applyLayout(layout: Layout) {
    setSettings(layout.settings)
    setItemCount(layout.itemCount)
    setItems(layout.items)
    setSelectedItem(null)
  }

  /** Puts one box back to the defaults by dropping its entry. */
  function resetItem(itemNumber: number) {
    const next = { ...items }
    delete next[itemNumber]
    setItems(next)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Layout Lab</h1>
        <p>Change a flexbox setting and watch the layout respond. Click a box to give it its own settings.</p>
      </header>

      <Presets onApply={applyLayout} onResetAll={() => applyLayout(DEFAULT_LAYOUT)} />

      <div className="workspace">
        <section className="controls" aria-label="Flexbox settings">
          <OptionGroup
            label="flex-direction"
            options={FLEX_DIRECTIONS}
            value={settings.direction}
            onChange={(direction) => setSettings({ ...settings, direction })}
          />
          <OptionGroup
            label="flex-wrap"
            options={FLEX_WRAPS}
            value={settings.wrap}
            onChange={(wrap) => setSettings({ ...settings, wrap })}
          />
          <OptionGroup
            label="justify-content"
            options={JUSTIFY_CONTENTS}
            value={settings.justifyContent}
            onChange={(justifyContent) => setSettings({ ...settings, justifyContent })}
          />
          <OptionGroup
            label="align-items"
            options={ALIGN_ITEMS}
            value={settings.alignItems}
            onChange={(alignItems) => setSettings({ ...settings, alignItems })}
          />
          <OptionGroup
            label="align-content"
            options={ALIGN_CONTENTS}
            value={settings.alignContent}
            onChange={(alignContent) => setSettings({ ...settings, alignContent })}
            hint={
              alignContentApplies(settings)
                ? undefined
                : 'No effect yet: it spreads lines of items, so set flex-wrap to wrap.'
            }
          />
          <RangeControl
            label="gap"
            value={settings.gap}
            {...GAP_RANGE}
            unit="px"
            onChange={(gap) => setSettings({ ...settings, gap })}
          />

          <div className="controls__preview-only">
            <h2>Preview only</h2>
            <p>Not part of the CSS. In a real page, your HTML decides how many items there are.</p>
            <RangeControl
              label="items"
              value={itemCount}
              {...ITEM_COUNT_RANGE}
              onChange={setItemCount}
            />
          </div>
        </section>

        <Preview
          settings={settings}
          itemCount={itemCount}
          items={items}
          selected={selected}
          onSelect={setSelectedItem}
        />
        <ItemPanel
          itemNumber={selected}
          containerAlignItems={settings.alignItems}
          settings={getItemSettings(items, selected ?? 0)}
          onChange={(itemSettings) => {
            if (selected !== null) setItems({ ...items, [selected]: itemSettings })
          }}
          onReset={() => {
            if (selected !== null) resetItem(selected)
          }}
          onDone={() => setSelectedItem(null)}
        />
        <CssOutput css={toCss(settings, items, itemCount)} />
      </div>
    </div>
  )
}
