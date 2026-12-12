import { BlogContent } from '@/lib/data/blog'

interface ContentRendererProps {
  content: BlogContent[]
}

export default function ContentRenderer({ content }: ContentRendererProps) {
  return (
    <article className="prose prose-stone max-w-none">
      {content.map((block, index) => {
        switch (block.type) {
          case 'paragraph':
            return (
              <p
                key={index}
                className="font-sans font-light text-[16px] leading-[1.85] text-ink-2 mb-6"
                dangerouslySetInnerHTML={{ __html: block.text }}
              />
            )

          case 'heading':
            if (block.level === 2) {
              return (
                <h2
                  key={index}
                  className="font-serif text-[26px] sm:text-[28px] text-ink font-normal mt-10 mb-4 tracking-[-0.01em]"
                >
                  {block.text}
                </h2>
              )
            } else {
              return (
                <h3
                  key={index}
                  className="font-sans font-semibold text-[18px] text-ink mt-8 mb-3"
                >
                  {block.text}
                </h3>
              )
            }

          case 'list':
            return (
              <ul key={index} className="list-none pl-4 mb-6 space-y-2">
                {block.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="relative font-sans font-light text-[15px] leading-[1.7] text-ink-2 pl-5"
                  >
                    {/* Custom bullet: 4px dot var(--accent) */}
                    <span
                      className="absolute left-0 top-[10px] w-1.5 h-1.5 rounded-full bg-accent-dark/70"
                      aria-hidden="true"
                    />
                    <span dangerouslySetInnerHTML={{ __html: item }} />
                  </li>
                ))}
              </ul>
            )

          case 'callout': {
            const variantStyles = {
              tip: 'border-accent-dark bg-accent-bg/40 text-ink',
              warning: 'border-amber-500 bg-amber-50 dark:bg-amber-950/20 text-ink',
              info: 'border-sky-500 bg-sky-50 dark:bg-sky-950/20 text-ink',
            }
            return (
              <div
                key={index}
                className={`border-l-4 rounded-r-[8px] p-4.5 py-4 px-5 my-6 font-sans font-normal text-[13px] leading-[1.6] ${
                  variantStyles[block.variant || 'info']
                }`}
                dangerouslySetInnerHTML={{ __html: block.text }}
              />
            )
          }

          case 'comparison':
            return (
              <div key={index} className="overflow-x-auto w-full my-8 border border-border/80 rounded-[8px] bg-bg-2/30">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-border bg-bg-2/70">
                      {block.headers.map((header, idx) => (
                        <th
                          key={idx}
                          className="font-sans font-medium text-[11px] uppercase tracking-[0.06em] text-ink-2 p-3.5 px-4"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rowIdx) => (
                      <tr
                        key={rowIdx}
                        className="border-b border-border last:border-0 hover:bg-bg-2/20 transition-colors duration-150"
                      >
                        {row.map((cell, cellIdx) => (
                          <td
                            key={cellIdx}
                            className="font-sans font-light text-[13px] text-ink-2 p-3.5 px-4"
                            dangerouslySetInnerHTML={{ __html: cell }}
                          />
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )

          default:
            return null
        }
      })}
    </article>
  )
}
