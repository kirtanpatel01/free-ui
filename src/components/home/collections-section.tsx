import { buttonStyles } from '#/components/ui/button'
import { muiTemplates } from '#/data/mui-templates'
import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'

const mantineCategories = [
  'Hero',
  'Navbars',
  'Headers',
  'Footers',
  'Stats',
  'Tables',
  'Auth',
  'App Cards',
]

export function CollectionsSection() {
  const dashboardTemplate =
    muiTemplates.find((t) => t.title === 'Dashboard') ?? muiTemplates[0]

  return (
    <section
      id="collections"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-20 md:px-8"
    >
      <div className="border-t border-border/80 pt-14">
        <p className="text-xs font-medium tracking-wider uppercase text-orange-600 dark:text-orange-400">
          Collections
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Blocks, templates &amp; examples
        </h2>
        <p className="mt-1.5 max-w-xl text-sm text-muted-foreground">
          Dedicated multi-section blocks and full-page templates beyond core
          component primitives.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-[20px] bg-muted/60 p-1.5 ring-1 ring-foreground/5 dark:ring-foreground/10 lg:col-span-6">
          <div className="flex h-full flex-col justify-between rounded-2xl bg-card p-6 shadow-xs ring-1 ring-foreground/5 dark:ring-foreground/10">
            <div>
              <p className="text-xs font-medium tracking-wider text-muted-foreground">
                MANTINE UI
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
                123 responsive UI blocks
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Headers, navbars, heroes, stats, authentication, and application
                cards indexed separately from Mantine&apos;s 131 core components.
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {mantineCategories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground ring-1 ring-foreground/5 dark:ring-foreground/10"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/mantine/blocks" className={buttonStyles({ size: 'sm' })}>
                Browse Blocks (123)
                <ArrowRight className="size-3.5" />
              </Link>
              <Link
                to="/mantine/components"
                className={buttonStyles({ variant: 'outline', size: 'sm' })}
              >
                Core Components (131)
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[20px] bg-muted/60 p-1.5 ring-1 ring-foreground/5 dark:ring-foreground/10 lg:col-span-6">
          <div className="grid h-full gap-5 rounded-2xl bg-card p-6 shadow-xs ring-1 ring-foreground/5 sm:grid-cols-2 sm:items-center dark:ring-foreground/10">
            <div>
              <p className="text-xs font-medium tracking-wider text-muted-foreground">
                MUI &amp; REACT ARIA
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
                8 MUI templates &amp; 7 React Aria examples
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Free dashboards, checkout, blog, and sign-in templates from MUI,
                plus accessible pattern examples from React Aria.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link
                  to="/mui/templates"
                  className={buttonStyles({ size: 'sm' })}
                >
                  MUI Templates (8)
                  <ArrowRight className="size-3.5" />
                </Link>
                <Link
                  to="/react-aria/examples"
                  className={buttonStyles({ variant: 'outline', size: 'sm' })}
                >
                  React Aria Examples (7)
                </Link>
              </div>
            </div>
            {dashboardTemplate?.image && (
              <img
                src={dashboardTemplate.image}
                alt={dashboardTemplate.title}
                width={1200}
                height={630}
                loading="lazy"
                decoding="async"
                className="aspect-[1200/630] w-full rounded-xl bg-muted object-contain ring-1 ring-foreground/5 dark:ring-foreground/10"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
