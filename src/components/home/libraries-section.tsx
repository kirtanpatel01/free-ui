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
    description: 'Tailwind & Motion components you own directly.',
  },
  {
    key: 'Primitives',
    heading: 'Headless primitives',
    description: 'Accessible behavior & keyboard navigation, unstyled.',
  },
  {
    key: 'Component Kit',
    heading: 'Component kits',
    description: 'Complete npm packages with built-in themes and layouts.',
  },
]

function getMonogram(name: string) {
  const words = name.trim().split(/\s+/)
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase()
  }
  return name.slice(0, 2).toUpperCase()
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
      className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-20 md:px-8"
    >
      <div className="flex flex-col justify-between gap-4 border-t border-border/80 pt-14 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium tracking-wider uppercase text-orange-600 dark:text-orange-400">
            Directory
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            All {libraries.length} libraries
          </h2>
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

          <div className="inline-flex flex-wrap items-center gap-1 rounded-full bg-muted/80 p-1 ring-1 ring-foreground/5 dark:ring-foreground/10">
            {filterTabs.map((tab) => {
              const active = selectedCategory === tab.key
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSelectedCategory(tab.key)}
                  className={cn(
                    'cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-all',
                    active
                      ? 'bg-background text-foreground shadow-xs ring-1 ring-foreground/5 dark:ring-foreground/10'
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
              (!trimmed || l.name.toLowerCase().includes(trimmed)),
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
                    className="group rounded-[20px] bg-muted/60 p-1 ring-1 ring-foreground/5 transition-all duration-200 hover:-translate-y-0.5 hover:bg-muted hover:ring-foreground/10 dark:ring-foreground/10 dark:hover:ring-foreground/20"
                  >
                    <div className="flex h-full flex-col justify-between rounded-2xl bg-card p-5 shadow-xs ring-1 ring-foreground/5 dark:ring-foreground/10">
                      <div className="flex items-start justify-between gap-2">
                        <span className="inline-flex size-8 items-center justify-center rounded-full bg-muted text-xs font-semibold tracking-tight text-foreground ring-1 ring-foreground/5 transition-colors group-hover:bg-orange-500/10 group-hover:text-orange-600 dark:ring-foreground/10 dark:group-hover:text-orange-400">
                          {getMonogram(lib.name)}
                        </span>
                        <ArrowUpRight className="size-4 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange-500" />
                      </div>
                      <div className="mt-6">
                        <p className="text-base font-semibold tracking-tight text-foreground">
                          {lib.name}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                          <span className="tabular-nums">
                            {lib.componentsCount} components
                          </span>
                          {lib.extraCount ? (
                            <span className="rounded-full bg-orange-500/10 px-2 py-0.5 font-medium text-orange-700 dark:text-orange-300">
                              +{lib.extraCount} {lib.extraLabel}
                            </span>
                          ) : null}
                        </div>
                      </div>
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
                (!trimmed || l.name.toLowerCase().includes(trimmed)),
            ).length === 0,
        ) && (
          <div className="rounded-[20px] bg-muted/60 p-1 ring-1 ring-foreground/5 dark:ring-foreground/10">
            <div className="flex flex-col items-center justify-center rounded-2xl bg-card px-6 py-14 text-center ring-1 ring-foreground/5 dark:ring-foreground/10">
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
          </div>
        )}
      </div>
    </section>
  )
}
