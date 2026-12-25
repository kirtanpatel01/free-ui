import { openCommandMenu } from '#/components/command-menu'
import { buttonStyles } from '#/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '#/components/ui/tabs'
import { libraries, type LibraryEntry } from '#/data/libraries'
import { Link } from '@tanstack/react-router'
import { ArrowRight, Search } from 'lucide-react'

const categoryTabs: Array<{
  key: LibraryEntry['category']
  label: string
}> = [
  { key: 'Copy-paste', label: 'Copy-paste' },
  { key: 'Primitives', label: 'Primitives' },
  { key: 'Component Kit', label: 'Kits' },
]

export function HomeHero() {
  const totalComponents = libraries.reduce(
    (sum, lib) => sum + lib.componentsCount,
    0,
  )
  const totalExtra = libraries.reduce(
    (sum, lib) => sum + (lib.extraCount ?? 0),
    0,
  )

  return (
    <section className="border-b border-border/70">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-16 md:px-8 md:pt-16 md:pb-20">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 lg:pt-2">
            <p className="text-sm font-medium text-muted-foreground">
              {libraries.length} libraries · {totalComponents} components ·{' '}
              {totalExtra} blocks &amp; templates
            </p>

            <h1 className="mt-3 max-w-xl text-4xl font-semibold tracking-[-0.025em] text-balance text-foreground sm:text-5xl">
              Free React UI libraries, indexed in one place.
            </h1>

            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
              Search components, unstyled primitives, blocks, and page templates
              with direct links to each project&apos;s documentation.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#libraries" className={buttonStyles({ size: 'lg' })}>
                Browse Libraries
                <ArrowRight className="size-4" />
              </a>
              <button
                type="button"
                onClick={openCommandMenu}
                className={buttonStyles({ variant: 'outline', size: 'lg' })}
              >
                <Search className="size-4" />
                Search All (⌘K)
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl border border-border/80 bg-card p-4 shadow-xs">
              <Tabs defaultValue="Copy-paste" className="gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-medium tracking-wider uppercase text-muted-foreground">
                    Quick Index
                  </span>
                  <TabsList>
                    {categoryTabs.map((tab) => (
                      <TabsTrigger key={tab.key} value={tab.key}>
                        {tab.label}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </div>

                {categoryTabs.map((tab) => {
                  const group = libraries.filter((l) => l.category === tab.key)
                  return (
                    <TabsContent key={tab.key} value={tab.key}>
                      <ul className="divide-y divide-border/70">
                        {group.map((lib) => (
                          <li key={lib.to}>
                            <Link
                              to={lib.to}
                              className="group flex items-start justify-between gap-4 py-3 transition-colors first:pt-1 last:pb-1"
                            >
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
                                  {lib.name}
                                </p>
                                <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                                  {lib.description}
                                </p>
                              </div>
                              <span className="shrink-0 rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
                                {lib.componentsCount}
                                {lib.extraCount ? `+${lib.extraCount}` : ''}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </TabsContent>
                  )
                })}
              </Tabs>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
