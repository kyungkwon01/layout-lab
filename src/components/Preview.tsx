import type { FlexSettings } from '../flex'

interface PreviewProps {
  settings: FlexSettings
  itemCount: number
}

export function Preview({ settings, itemCount }: PreviewProps) {
  // [1, 2, 3, ...] up to itemCount
  const items = Array.from({ length: itemCount }, (_, i) => i + 1)

  return (
    <section className="preview" aria-label="Preview">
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
        {items.map((item) => (
          <div key={item} className="preview__item">
            {item}
          </div>
        ))}
      </div>
    </section>
  )
}
