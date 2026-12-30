/** Plain text in which `backticks` mark code. */
export function Rich({ text }: { text: string }) {
  return text.split('`').map((part, index) =>
    index % 2 === 1 ? (
      <code key={index} className="rounded-[5px] bg-panel px-[0.35em] py-[0.1em] font-mono text-[0.88em] break-words">
        {part}
      </code>
    ) : (
      part
    ),
  )
}
