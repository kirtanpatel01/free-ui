import { Button } from '#/components/ui/button'
import { Card, CardHeader, CardTitle } from '#/components/ui/card'
import { GooeyInput } from '#/components/ui/gooey-input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '#/components/ui/tabs'
import type { LibraryItem } from '#/data/types'
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { PageBreadcrumb, type BreadcrumbItem } from './page-breadcrumb'
import { SiteFooter } from './site-footer'

interface LibraryCatalogProps {
  items: LibraryItem[]
  breadcrumbs: BreadcrumbItem[]
}

export function LibraryCatalog({ items, breadcrumbs }: LibraryCatalogProps) {
  const [query, setQuery] = useState('')

  const currentLabel = breadcrumbs[breadcrumbs.length - 1]?.label ?? 'Catalog'

  const filteredItems = items
    .filter((item) =>
      item.title.toLowerCase().includes(query.trim().toLowerCase()),
    )
    .sort((a, b) => a.title.localeCompare(b.title))

  const emptyState = (
    <div className="flex flex-col items-center justify-center rounded-[20px] border border-neutral-200/80 bg-neutral-50 px-6 py-16 text-center">
      <p className="text-sm font-medium text-neutral-900">
        No results match &ldquo;{query.trim()}&rdquo;
      </p>
      <p className="mt-1 text-xs text-neutral-500">
        Try a different keyword or clear the search filter.
      </p>
      <Button
        variant="outline"
        size="sm"
        className="mt-4"
        onClick={() => setQuery('')}
      >
        Clear search
      </Button>
    </div>
  )

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Tabs defaultValue="cards" className="flex-1 gap-0">
        <div className="sticky top-0 z-20 border-b border-neutral-200/80 bg-white/85 backdrop-blur-md">
          <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 md:px-8">
            <PageBreadcrumb items={breadcrumbs} />
            <div className="flex flex-wrap items-center gap-3">
              <GooeyInput
                value={query}
                onValueChange={setQuery}
                placeholder="Search..."
                collapsedWidth={120}
                expandedWidth={190}
                expandedOffset={40}
              />
              <TabsList>
                <TabsTrigger value="cards">Cards</TabsTrigger>
                <TabsTrigger value="list">List</TabsTrigger>
              </TabsList>
            </div>
          </div>
        </div>

        <div className="mx-auto w-full max-w-7xl px-4 pt-8 pb-16 md:px-8">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="text-2xl font-semibold tracking-tight text-neutral-900">
              {currentLabel}
            </h1>
            <p className="font-mono text-xs text-neutral-500">
              {query.trim()
                ? `${filteredItems.length} of ${items.length} matching "${query.trim()}"`
                : `${items.length} free items`}
            </p>
          </div>

          <TabsContent value="cards">
            {filteredItems.length === 0 ? (
              emptyState
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredItems.map((item) => (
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
                          className={`aspect-[1200/630] w-full border-b border-neutral-200/70 bg-neutral-100 ${item.image.includes('assets.aceternity.com') ? 'object-cover' : 'object-contain'}`}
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
            )}
          </TabsContent>

          <TabsContent value="list">
            {filteredItems.length === 0 ? (
              emptyState
            ) : (
              <ul className="mx-auto grid max-w-4xl grid-cols-1 gap-4 px-2 sm:grid-cols-3">
                {filteredItems.map((item) => (
                  <li key={item.url}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-neutral-800 hover:underline"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </TabsContent>
        </div>
      </Tabs>
      <SiteFooter />
    </div>
  )
}
