import type { FlexSettings } from '../flex'

const ITEMS = [1, 2, 3, 4, 5]

export function Preview({ settings }: { settings: FlexSettings }) {
  return (
    <section className="preview" aria-label="Preview">
      <div
        className="preview__container"
        style={{
          display: 'flex',
          flexDirection: settings.direction,
          justifyContent: settings.justifyContent,
          alignItems: settings.alignItems,
        }}
      >
        {ITEMS.map((item) => (
          <div key={item} className="preview__item">
            {item}
          </div>
        ))}
      </div>
    </section>
  )
}
