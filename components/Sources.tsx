import { CHECKED, SOURCES, type SourceId } from '@/lib/comparisons'

/** A page's numbered source list: `order` is the list, so footnote numbers follow it. */
type Order = readonly SourceId[]

function number(order: Order, id: SourceId): number {
  const n = order.indexOf(id) + 1
  // Fails the static build rather than publishing a footnote that points nowhere
  if (!n) throw new Error(`Source ${id} is cited but not in this page's source list`)
  return n
}

/** Footnote links after a fact, e.g. [2][5], each pointing at its entry in SourceList. */
export function Cite({ ids, order }: { ids: SourceId[]; order: Order }): React.ReactElement {
  return (
    <sup className="whitespace-nowrap">
      {ids.map((id) => {
        const n = number(order, id)
        return (
          <a
            key={id}
            href={`#source-${n}`}
            className="ml-0.5 text-accent-tertiary hover:underline"
            aria-label={`Source ${n}`}
          >
            [{n}]
          </a>
        )
      })}
    </sup>
  )
}

/** The numbered sources, each with the date it was checked. */
export function SourceList({ order }: { order: Order }): React.ReactElement {
  return (
    <ol className="list-decimal pl-6 space-y-2 text-sm text-text-secondary">
      {order.map((id, i) => (
        <li key={id} id={`source-${i + 1}`}>
          <a
            href={SOURCES[id].url}
            className="text-accent-primary hover:underline break-words"
            rel="noopener"
          >
            {SOURCES[id].title}
          </a>
          , checked {CHECKED}
        </li>
      ))}
    </ol>
  )
}
