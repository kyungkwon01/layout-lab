import { useState } from 'react'
import { CssOutput } from './components/CssOutput'
import { OptionGroup } from './components/OptionGroup'
import { Preview } from './components/Preview'
import {
  ALIGN_ITEMS,
  DEFAULT_SETTINGS,
  FLEX_DIRECTIONS,
  JUSTIFY_CONTENTS,
  toCss,
  type FlexSettings,
} from './flex'

export default function App() {
  // One state object holds every setting. The preview and the CSS are both
  // calculated from it, so they can never disagree.
  const [settings, setSettings] = useState<FlexSettings>(DEFAULT_SETTINGS)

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
        </section>

        <Preview settings={settings} />
        <CssOutput css={toCss(settings)} />
      </div>
    </div>
  )
}
