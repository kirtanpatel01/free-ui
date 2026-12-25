import { buttonStyles } from '#/components/ui/button'
import { Card, CardHeader, CardTitle } from '#/components/ui/card'
import { PreviewImage } from '#/components/ui/preview-image'
import { aceternityComponents } from '#/data/aceternity-components'
import { chakraUiComponents } from '#/data/chakra-ui-components'
import { heroUiComponents } from '#/data/heroui-components'
import { magicUiComponents } from '#/data/magic-ui-components'
import { muiComponents } from '#/data/mui-components'
import { untitledUiComponents } from '#/data/untitled-ui-components'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'

const featuredSamples = [
  {
    library: 'Aceternity UI',
    to: '/aceternity',
    item:
      aceternityComponents.find((c) => c.title === '3D Card Effect') ??
      aceternityComponents[0],
  },
  {
    library: 'MUI',
    to: '/mui/components',
    item: muiComponents.find((c) => c.title === 'Button') ?? muiComponents[0],
  },
  {
    library: 'Magic UI',
    to: '/magic-ui',
    item:
      magicUiComponents.find((c) => c.title === 'Marquee') ??
      magicUiComponents[0],
  },
  {
    library: 'Untitled UI',
    to: '/untitled-ui',
    item:
      untitledUiComponents.find((c) => c.title === 'Buttons') ??
      untitledUiComponents[0],
  },
  {
    library: 'HeroUI',
    to: '/heroui',
    item:
      heroUiComponents.find((c) => c.title === 'Accordion') ??
      heroUiComponents[0],
  },
  {
    library: 'Chakra UI',
    to: '/chakra-ui',
    item:
      chakraUiComponents.find((c) => c.title === 'Accordion') ??
      chakraUiComponents[0],
  },
]

export function SamplesSection() {
  return (
    <section
      id="samples"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 md:px-8"
    >
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Featured components
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Direct entries from six indexed libraries.
          </p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featuredSamples.map(({ library, to, item }) => (
          <Card key={`${library}-${item.url}`} className="group justify-between">
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <PreviewImage src={item.image} alt={item.title} />
            </a>
            <CardHeader className="flex flex-row items-center justify-between gap-3">
              <div className="min-w-0">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  <CardTitle className="truncate text-base">
                    {item.title}
                  </CardTitle>
                  <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                </a>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {library}
                </p>
              </div>
              <Link
                to={to}
                className={buttonStyles({ variant: 'outline', size: 'xs' })}
              >
                Open list
              </Link>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  )
}
