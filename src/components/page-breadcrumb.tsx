import { Link } from '@tanstack/react-router'
import { ArrowLeft, ChevronRight } from 'lucide-react'
import { Fragment } from 'react'

export interface BreadcrumbItem {
  label: string
  to?: string
}

export function PageBreadcrumb({ items }: { items: BreadcrumbItem[] }) {
  const backTarget = items.length >= 2 ? items[items.length - 2]?.to ?? '/' : '/'

  return (
    <div className="flex items-center gap-3 text-sm">
      <Link
        to={backTarget}
        className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" />
        Back
      </Link>
      <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-1.5 text-muted-foreground">
        {items.map((item, idx) => (
          <Fragment key={item.label}>
            {idx > 0 && <ChevronRight className="size-3.5 opacity-50" />}
            {item.to && idx < items.length - 1 ? (
              <Link to={item.to} className="hover:text-foreground transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-foreground">{item.label}</span>
            )}
          </Fragment>
        ))}
      </nav>
    </div>
  )
}
