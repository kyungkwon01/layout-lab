import { useEffect, useRef, useState } from 'react'

type CopyStatus = 'idle' | 'copied' | 'failed'

const STATUS_MESSAGES: Record<CopyStatus, string> = {
  idle: '',
  copied: 'Copied!',
  failed: 'Couldn’t copy. Select the code and copy it yourself.',
}

/** How long "Copied!" stays on screen. */
const FEEDBACK_MS = 2000

export function CssOutput({ css }: { css: string }) {
  const [status, setStatus] = useState<CopyStatus>('idle')
  const timer = useRef<number | undefined>(undefined)

  // Clear a pending timer if the component goes away, so it never tries
  // to update state after unmounting.
  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copy() {
    window.clearTimeout(timer.current)
    try {
      // The Clipboard API only works on https or localhost, and the
      // browser can refuse, so failure is a real case to handle.
      await navigator.clipboard.writeText(css)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
    timer.current = window.setTimeout(() => setStatus('idle'), FEEDBACK_MS)
  }

  return (
    <section className="css-output" aria-labelledby="css-output-heading">
      <div className="css-output__header">
        <h2 id="css-output-heading">CSS</h2>
        <button type="button" className="css-output__copy" onClick={copy}>
          Copy CSS
        </button>
      </div>
      <pre>
        <code>{css}</code>
      </pre>
      {/* role="status" makes screen readers announce the message when it changes. */}
      <p role="status" className={`css-output__status css-output__status--${status}`}>
        {STATUS_MESSAGES[status]}
      </p>
    </section>
  )
}
