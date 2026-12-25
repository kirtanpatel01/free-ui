import { Button } from '#/components/ui/button'
import { Input } from '#/components/ui/input'
import { libraries, type LibraryEntry } from '#/data/libraries'
import { cn } from '#/lib/utils'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Search } from 'lucide-react'
import * as React from 'react'

type FilterKey = 'All' | LibraryEntry['category']

const filterTabs: Array<{ key: FilterKey; label: string }> = [
  { key: 'All', label: 'All' },
  { key: 'Copy-paste', label: 'Copy-paste' },
  { key: 'Primitives', label: 'Primitives' },
  { key: 'Component Kit', label: 'Component Kits' },
]

const categoryOrder: Array<{
  key: LibraryEntry['category']
  heading: string
  description: string
}> = [
  {
    key: 'Copy-paste',
    heading: 'Copy-paste libraries',
    description: 'Tailwind & Motion components copied directly into your repo.',
  },
  {
    key: 'Primitives',
    heading: 'Headless primitives',
    description: 'Unstyled accessibility and keyboard-navigation primitives.',
  },
  {
    key: 'Component Kit',
    heading: 'Component kits',
    description: 'Full npm packages with built-in themes and layouts.',
  },
]

function getDomain(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

export function LibrariesSection() {
  const [selectedCategory, setSelectedCategory] =
    React.useState<FilterKey>('All')
  const [query, setQuery] = React.useState('')

  const trimmed = query.trim().toLowerCase()

  const visibleCategories = categoryOrder.filter(
    (cat) => selectedCategory === 'All' || cat.key === selectedCategory,
  )

  return (
    <section
      id="libraries"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-16 md:px-8"
    >
      <div className="flex flex-col justify-between gap-4 border-t border-border/80 pt-14 lg:flex-row lg:items-end">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            All {libraries.length} libraries
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Filter by architecture model or library name.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-3.5 size-3.5 text-muted-foreground" />
            <Input
              id="directory-library-filter"
              name="directory-library-filter"
              type="search"
              size="sm"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter libraries..."
              aria-label="Filter libraries"
              className="w-48 pl-9"
            />
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-border/80 bg-muted p-1">
            {filterTabs.map((tab) => {
              const active = selectedCategory === tab.key
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSelectedCategory(tab.key)}
                  className={cn(
                    'cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'bg-background text-foreground shadow-xs'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="mt-10 space-y-12">
        {visibleCategories.map((cat) => {
          const group = libraries.filter(
            (l) =>
              l.category === cat.key &&
              (!trimmed ||
                l.name.toLowerCase().includes(trimmed) ||
                l.description.toLowerCase().includes(trimmed)),
          )

          if (group.length === 0) return null

          return (
            <div key={cat.key}>
              <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-base font-semibold text-foreground">
                  {cat.heading}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {cat.description}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {group.map((lib) => (
                  <Link
                    key={lib.to}
                    to={lib.to}
                    className="group flex flex-col justify-between rounded-xl border border-border/80 bg-card p-5 shadow-xs transition-colors hover:border-foreground/25"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-base font-semibold tracking-tight text-foreground">
                          {lib.name}
                        </p>
                        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                        {lib.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-border/60 pt-3 text-xs text-muted-foreground">
                      <span className="tabular-nums font-medium text-foreground">
                        {lib.componentsCount}
                        {lib.extraCount ? ` + ${lib.extraCount}` : ''} items
                      </span>
                      <span className="truncate">{getDomain(lib.website)}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )
        })}

        {visibleCategories.every(
          (cat) =>
            libraries.filter(
              (l) =>
                l.category === cat.key &&
                (!trimmed ||
                  l.name.toLowerCase().includes(trimmed) ||
                  l.description.toLowerCase().includes(trimmed)),
            ).length === 0,
        ) && (
          <div className="flex flex-col items-center justify-center rounded-xl border border-border/80 bg-card px-6 py-14 text-center">
            <p className="font-medium text-foreground">
              No libraries match &ldquo;{query.trim()}&rdquo;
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
        )}
      </div>
    </section>
  )
}
