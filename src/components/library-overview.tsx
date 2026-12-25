import { Button } from '#/components/ui/button'
import { Card, CardHeader, CardTitle } from '#/components/ui/card'
import type { LibraryItem } from '#/data/types'
import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { PageBreadcrumb, type BreadcrumbItem } from './page-breadcrumb'

interface OverviewSection {
  title: string
  items: LibraryItem[]
  browseLabel: string
  browseTo: string
}

interface LibraryOverviewProps {
  name: string
  breadcrumbs: BreadcrumbItem[]
  sections: OverviewSection[]
}

export function LibraryOverview({
  name,
  breadcrumbs,
  sections,
}: LibraryOverviewProps) {
  return (
    <div className="p-8 pt-24 space-y-12">
      <div className="fixed top-0 inset-x-0 z-10 flex items-center justify-between gap-4 bg-background/80 backdrop-blur-md px-8 py-4 border-b border-border/40">
        <PageBreadcrumb items={breadcrumbs} />
        <span className="text-sm font-semibold">{name}</span>
      </div>

      {sections.map((section) => {
        const preview = [...section.items]
          .sort((a, b) => a.title.localeCompare(b.title))
          .slice(0, 5)

        return (
          <section key={section.browseTo} className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-baseline gap-2">
                <h2 className="text-xl font-bold">{section.title}</h2>
                <span className="text-sm text-muted-foreground">
                  ({section.items.length})
                </span>
              </div>
              <Button variant="outline" asChild>
                <Link to={section.browseTo}>
                  {section.browseLabel}
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {preview.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <Card className="group-hover:shadow-primary max-w-sm h-full justify-between">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="rounded-xl"
                      />
                    )}
                    <CardHeader>
                      <CardTitle className="text-xl">{item.title}</CardTitle>
                    </CardHeader>
                  </Card>
                </a>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
