import { Button } from '#/components/ui/button'
import { Card, CardHeader, CardTitle } from '#/components/ui/card'
import type { LibraryItem } from '#/data/types'
import { Link } from '@tanstack/react-router'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { PageBreadcrumb, type BreadcrumbItem } from './page-breadcrumb'
import { SiteFooter } from './site-footer'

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
    <div className="min-h-screen flex flex-col bg-white">
      <div className="sticky top-0 z-20 border-b border-neutral-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3.5 md:px-8">
          <PageBreadcrumb items={breadcrumbs} />
          <span className="text-sm font-semibold text-neutral-900">{name}</span>
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl flex-1 space-y-14 px-4 pt-8 pb-16 md:px-8">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
            {name}
          </h1>
          <p className="mt-1 text-sm text-neutral-600">
            Preview a few items from each collection or open the full searchable
            list.
          </p>
        </div>

        {sections.map((section) => {
          const preview = [...section.items]
            .sort((a, b) => a.title.localeCompare(b.title))
            .slice(0, 4)

          return (
            <section key={section.browseTo} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-baseline gap-2">
                  <h2 className="text-xl font-semibold text-neutral-900">
                    {section.title}
                  </h2>
                  <span className="font-mono text-xs text-neutral-500">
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

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {preview.map((item) => (
                  <a
                    key={item.url}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group"
                  >
                    <Card className="h-full justify-between transition duration-200 group-hover:shadow-primary">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.title}
                          width={1200}
                          height={630}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[1200/630] w-full border-b border-neutral-200/70 bg-neutral-100 object-contain"
                        />
                      )}
                      <CardHeader>
                        <div className="flex items-start justify-between gap-2">
                          <CardTitle className="text-lg">{item.title}</CardTitle>
                          <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-neutral-500 transition-colors group-hover:text-neutral-900" />
                        </div>
                        {item.category && (
                          <span className="mt-1 inline-block w-fit rounded-md bg-neutral-100 px-2 py-0.5 font-mono text-[11px] text-neutral-600">
                            {item.category}
                          </span>
                        )}
                      </CardHeader>
                    </Card>
                  </a>
                ))}
              </div>
            </section>
          )
        })}
      </div>

      <SiteFooter />
    </div>
  )
}
