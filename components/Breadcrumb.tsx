import Link from 'next/link'
import { FiChevronRight } from '@/lib/icons'

interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
  className?: string
}

/**
 * Breadcrumb navigation component for improved user orientation
 *
 * Features:
 * - Accessible navigation with proper ARIA attributes
 * - Visual separator between items
 * - Current page is not linked
 *
 * The matching BreadcrumbList is in the page's JSON-LD graph: pass the same trail, from
 * breadcrumbs() in lib/structuredData.ts.
 *
 * @param items - Array of breadcrumb items with label and optional href
 * @param className - Optional CSS classes
 *
 * @example
 * ```tsx
 * <Breadcrumb items={breadcrumbs('/privacy/')} />
 * ```
 */
export default function Breadcrumb({ items, className = '' }: BreadcrumbProps): React.ReactElement {
  return (
    <nav aria-label="Breadcrumb" className={`text-sm ${className}`.trim()}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item, index) => {
          const isLast = index === items.length - 1

          return (
            <li key={index} className="flex items-center">
              {!isLast && item.href ? (
                <>
                  <Link
                    href={item.href}
                    className="text-text-secondary hover:text-accent-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                  <FiChevronRight className="w-4 h-4 mx-2 text-text-tertiary" aria-hidden="true" />
                </>
              ) : (
                <span className="text-text-primary" aria-current={isLast ? 'page' : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
