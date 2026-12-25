import { buttonStyles } from '#/components/ui/button'
import { PreviewImage } from '#/components/ui/preview-image'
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
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Blocks, templates &amp; examples
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Multi-section blocks and full-page templates beyond core primitives.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-xl border border-border/80 bg-card p-6 shadow-xs lg:col-span-6">
          <div>
            <p className="text-xs font-medium tracking-wider text-muted-foreground">
              MANTINE UI
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
              123 responsive UI blocks
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Indexed separately from Mantine&apos;s 131 core components:{' '}
              <span className="text-foreground">
                {mantineCategories.join(' · ')}
              </span>
              .
            </p>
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

        <div className="grid gap-5 rounded-xl border border-border/80 bg-card p-6 shadow-xs sm:grid-cols-2 sm:items-center lg:col-span-6">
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
              <Link to="/mui/templates" className={buttonStyles({ size: 'sm' })}>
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
          {dashboardTemplate && (
            <div className="overflow-hidden rounded-lg border border-border/80">
              <PreviewImage
                src={dashboardTemplate.image}
                alt={dashboardTemplate.title}
                className="border-b-0"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
