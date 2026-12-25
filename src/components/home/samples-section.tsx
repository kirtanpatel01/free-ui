import { buttonStyles } from '#/components/ui/button'
import { aceternityComponents } from '#/data/aceternity-components'
import { chakraUiComponents } from '#/data/chakra-ui-components'
import { heroUiComponents } from '#/data/heroui-components'
import { magicUiComponents } from '#/data/magic-ui-components'
import { muiComponents } from '#/data/mui-components'
import { untitledUiComponents } from '#/data/untitled-ui-components'
import { cn } from '#/lib/utils'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'

const featuredSamples = [
  {
    library: 'Aceternity UI',
    to: '/aceternity',
    featured: true,
    item:
      aceternityComponents.find((c) => c.title === '3D Card Effect') ??
      aceternityComponents[0],
  },
  {
    library: 'MUI',
    to: '/mui/components',
    featured: true,
    item: muiComponents.find((c) => c.title === 'Button') ?? muiComponents[0],
  },
  {
    library: 'Magic UI',
    to: '/magic-ui',
    featured: false,
    item:
      magicUiComponents.find((c) => c.title === 'Marquee') ??
      magicUiComponents[0],
  },
  {
    library: 'Untitled UI',
    to: '/untitled-ui',
    featured: false,
    item:
      untitledUiComponents.find((c) => c.title === 'Buttons') ??
      untitledUiComponents[0],
  },
  {
    library: 'HeroUI',
    to: '/heroui',
    featured: false,
    item:
      heroUiComponents.find((c) => c.title === 'Accordion') ??
      heroUiComponents[0],
  },
  {
    library: 'Chakra UI',
    to: '/chakra-ui',
    featured: false,
    item:
      chakraUiComponents.find((c) => c.title === 'Accordion') ??
      chakraUiComponents[0],
  },
]

export function SamplesSection() {
  return (
    <section
      id="samples"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 md:px-8 md:py-20"
    >
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium tracking-wider uppercase text-orange-600 dark:text-orange-400">
            Showcase
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Real previews from the catalog
          </h2>
        </div>
        <p className="max-w-md text-sm text-muted-foreground">
          Indexed directly from each library&apos;s official documentation.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {featuredSamples.map(({ library, to, item, featured }) => (
          <div
            key={`${library}-${item.url}`}
            className={cn(
              'group flex flex-col justify-between overflow-hidden rounded-[20px] bg-muted/60 p-1.5 ring-1 ring-foreground/5 transition-all duration-200 hover:bg-muted hover:ring-foreground/10 dark:ring-foreground/10 dark:hover:ring-foreground/20',
              featured && 'lg:col-span-2',
            )}
          >
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block overflow-hidden rounded-2xl bg-card shadow-xs ring-1 ring-foreground/5 dark:ring-foreground/10"
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={item.title}
                  width={1200}
                  height={630}
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    'aspect-[1200/630] w-full bg-muted/50 transition-transform duration-300 group-hover:scale-[1.02]',
                    item.image.includes('assets.aceternity.com')
                      ? 'object-cover'
                      : 'object-contain',
                  )}
                />
              )}
            </a>
            <div className="flex items-center justify-between gap-3 px-2.5 pt-3 pb-1.5">
              <div className="min-w-0">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 truncate font-semibold text-foreground hover:underline"
                >
                  <span className="truncate">{item.title}</span>
                  <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-orange-500" />
                </a>
                <p className="text-xs text-muted-foreground">{library}</p>
              </div>
              <Link
                to={to}
                className={buttonStyles({ variant: 'outline', size: 'xs' })}
              >
                Open list
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
