import { useState } from 'react'
import { CssOutput } from './components/CssOutput'
import { OptionGroup } from './components/OptionGroup'
import { Preview } from './components/Preview'
import { RangeControl } from './components/RangeControl'
import {
  ALIGN_CONTENTS,
  ALIGN_ITEMS,
  alignContentApplies,
  DEFAULT_ITEM_COUNT,
  DEFAULT_SETTINGS,
  FLEX_DIRECTIONS,
  FLEX_WRAPS,
  GAP_RANGE,
  ITEM_COUNT_RANGE,
  JUSTIFY_CONTENTS,
  toCss,
  type FlexSettings,
} from './flex'

export default function App() {
  // One state object holds every CSS setting. The preview and the CSS are
  // both calculated from it, so they can never disagree.
  const [settings, setSettings] = useState<FlexSettings>(DEFAULT_SETTINGS)
  // Kept separate on purpose: the number of boxes isn't CSS.
  const [itemCount, setItemCount] = useState(DEFAULT_ITEM_COUNT)

  return (
    <div className="app">
      <header className="app-header">
        <h1>Layout Lab</h1>
        <p>Change a flexbox setting and watch the layout respond.</p>
      </header>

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

        <Preview settings={settings} itemCount={itemCount} />
        <CssOutput css={toCss(settings)} />
      </div>
    </div>
  )
}
