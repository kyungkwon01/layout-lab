export function CssOutput({ css }: { css: string }) {
  return (
    <section className="css-output" aria-labelledby="css-output-heading">
      <h2 id="css-output-heading">CSS</h2>
      <pre>
        <code>{css}</code>
      </pre>
    </section>
  )
}
