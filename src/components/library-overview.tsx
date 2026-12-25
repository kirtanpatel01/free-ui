import { openCommandMenu } from '#/components/command-menu'
import { buttonStyles } from '#/components/ui/button'
import { Card, CardHeader, CardTitle } from '#/components/ui/card'
import type { LibraryItem } from '#/data/types'
import { useTheme } from '#/hooks/use-theme'
import { Link } from '@tanstack/react-router'
import { ArrowRight, ArrowUpRight, Moon, Search, Sun } from 'lucide-react'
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
  const { resolvedTheme, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 md:px-8">
          <PageBreadcrumb items={breadcrumbs} />
          <div className="flex items-center gap-2">
            <span className="hidden text-sm font-semibold text-foreground sm:inline">
              {name}
            </span>
            <button
              type="button"
              onClick={openCommandMenu}
              className={buttonStyles({
                variant: 'outline',
                size: 'sm',
                className: 'gap-2 text-muted-foreground hover:text-foreground',
              })}
            >
              <Search className="size-3.5" />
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

      <div className="mx-auto w-full max-w-7xl flex-1 space-y-14 px-4 pt-8 pb-16 md:px-8">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {name}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Preview items from each collection or open the full searchable
            index.
          </p>
        </div>

        {sections.map((section) => {
          const preview = [...section.items]
            .sort((a, b) => a.title.localeCompare(b.title))
            .slice(0, 4)

          return (
            <section key={section.browseTo} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-baseline gap-2.5">
                  <h2 className="text-xl font-semibold tracking-tight text-foreground">
                    {section.title}
                  </h2>
                  <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs tabular-nums text-muted-foreground ring-1 ring-foreground/5 dark:ring-foreground/10">
                    {section.items.length}
                  </span>
                </div>
                <Link
                  to={section.browseTo}
                  className={buttonStyles({ variant: 'outline', size: 'sm' })}
                >
                  {section.browseLabel}
                  <ArrowRight className="size-4" />
                </Link>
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
                    <Card className="h-full justify-between transition duration-200">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.title}
                          width={1200}
                          height={630}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[1200/630] w-full border-b border-border/70 bg-muted/60 object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      )}
                      <CardHeader>
                        <div className="flex items-start justify-between gap-2">
                          <CardTitle className="text-base">
                            {item.title}
                          </CardTitle>
                          <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange-500" />
                        </div>
                        {item.category && (
                          <span className="mt-1 inline-block w-fit rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground ring-1 ring-foreground/5 dark:ring-foreground/10">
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
