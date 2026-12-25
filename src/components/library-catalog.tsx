import { openCommandMenu } from '#/components/command-menu'
import { Button, buttonStyles } from '#/components/ui/button'
import { Card, CardHeader, CardTitle } from '#/components/ui/card'
import { Input } from '#/components/ui/input'
import { PreviewImage } from '#/components/ui/preview-image'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '#/components/ui/tabs'
import { libraries } from '#/data/libraries'
import type { LibraryItem } from '#/data/types'
import { useTheme } from '#/hooks/use-theme'
import { cn } from '#/lib/utils'
import { ArrowUpRight, Moon, Search, Sun } from 'lucide-react'
import { useMemo, useState } from 'react'
import { PageBreadcrumb, type BreadcrumbItem } from './page-breadcrumb'
import { SiteFooter } from './site-footer'

interface LibraryCatalogProps {
  items: LibraryItem[]
  breadcrumbs: BreadcrumbItem[]
}

export function LibraryCatalog({ items, breadcrumbs }: LibraryCatalogProps) {
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const { resolvedTheme, toggleTheme } = useTheme()

  const currentLabel = breadcrumbs[breadcrumbs.length - 1]?.label ?? 'Catalog'

  const libraryMeta = useMemo(() => {
    const parent = breadcrumbs[1]
    if (!parent) return undefined
    return libraries.find(
      (l) => l.name === parent.label || (parent.to && l.to === parent.to),
    )
  }, [breadcrumbs])

  const categories = useMemo(() => {
    const set = new Set<string>()
    for (const item of items) {
      if (item.category) set.add(item.category)
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b))
  }, [items])

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items
      .filter((item) => {
        const matchesCategory =
          selectedCategory === 'All' || item.category === selectedCategory
        const matchesQuery = !q || item.title.toLowerCase().includes(q)
        return matchesCategory && matchesQuery
      })
      .sort((a, b) => a.title.localeCompare(b.title))
  }, [items, query, selectedCategory])

  const emptyState = (
    <div className="flex flex-col items-center justify-center rounded-xl border border-border/80 bg-card px-6 py-16 text-center">
      <p className="font-medium text-foreground">
        No results match {query.trim() ? `"${query.trim()}"` : 'this filter'}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">
        Try a different keyword or reset your filters.
      </p>
      <Button
        variant="outline"
        size="sm"
        className="mt-4"
        onClick={() => {
          setQuery('')
          setSelectedCategory('All')
        }}
      >
        Reset filters
      </Button>
    </div>
  )

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Tabs defaultValue="cards" className="flex-1 gap-0">
        <header className="sticky top-0 z-30 border-b border-border/80 bg-background/90 backdrop-blur-md">
          <div className="mx-auto flex min-h-16 w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 md:px-8">
            <PageBreadcrumb items={breadcrumbs} />
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex items-center">
                <Search className="pointer-events-none absolute left-3.5 size-3.5 text-muted-foreground" />
                <Input
                  id="catalog-item-filter"
                  name="catalog-item-filter"
                  type="search"
                  size="sm"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter items..."
                  aria-label="Filter items"
                  className="w-44 pl-9 sm:w-52"
                />
              </div>
              <TabsList>
                <TabsTrigger value="cards">Cards</TabsTrigger>
                <TabsTrigger value="list">List</TabsTrigger>
              </TabsList>
              <button
                type="button"
                onClick={openCommandMenu}
                aria-label="Open global search"
                className={buttonStyles({
                  variant: 'outline',
                  size: 'sm',
                  className:
                    'hidden gap-1.5 text-muted-foreground md:inline-flex',
                })}
              >
                <kbd className="text-[11px] font-medium">⌘K</kbd>
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
                className={buttonStyles({
                  variant: 'outline',
                  size: 'icon-sm',
                })}
              >
                {resolvedTheme === 'dark' ? (
                  <Sun className="size-3.5" />
                ) : (
                  <Moon className="size-3.5" />
                )}
              </button>
            </div>
          </div>
        </header>

        <div className="mx-auto w-full max-w-7xl px-4 pt-8 pb-16 md:px-8">
          <div className="mb-6 flex flex-col justify-between gap-4 border-b border-border/70 pb-6 sm:flex-row sm:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {currentLabel}
                </h1>
                {libraryMeta && (
                  <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                    {libraryMeta.category}
                  </span>
                )}
              </div>
              {libraryMeta && (
                <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
                  {libraryMeta.description}
                </p>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <p className="text-xs font-medium tabular-nums text-muted-foreground">
                {filteredItems.length} of {items.length} items
              </p>
              {libraryMeta && (
                <a
                  href={libraryMeta.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles({ variant: 'outline', size: 'xs' })}
                >
                  Official Docs
                  <ArrowUpRight className="size-3.5" />
                </a>
              )}
            </div>
          </div>

          {categories.length > 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-1.5">
              {['All', ...categories].map((cat) => {
                const active = selectedCategory === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      'cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors',
                      active
                        ? 'bg-linear-to-b from-orange-400 to-orange-600 text-orange-50 shadow-xs'
                        : 'border border-border/80 bg-muted/70 text-muted-foreground hover:bg-muted hover:text-foreground',
                    )}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>
          )}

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
                    <Card className="h-full justify-between">
                      <PreviewImage src={item.image} alt={item.title} />
                      <CardHeader>
                        <div className="flex items-start justify-between gap-2">
                          <CardTitle className="text-base">
                            {item.title}
                          </CardTitle>
                          <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                        </div>
                        {item.category && (
                          <span className="mt-1 inline-block w-fit rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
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
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {filteredItems.map((item) => (
                  <li key={item.url}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-2 rounded-xl border border-transparent px-3 py-2 text-sm text-foreground transition-colors hover:border-border/80 hover:bg-muted/70"
                    >
                      <span className="truncate font-medium">{item.title}</span>
                      <span className="flex shrink-0 items-center gap-2">
                        {item.category && (
                          <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
                            {item.category}
                          </span>
                        )}
                        <ArrowUpRight className="size-3.5 text-muted-foreground transition-colors group-hover:text-primary" />
                      </span>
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
