import { Logo } from '#/components/logo'
import { SiteFooter } from '#/components/site-footer'
import { aceternityComponents } from '#/data/aceternity-components'
import { chakraUiComponents } from '#/data/chakra-ui-components'
import { heroUiComponents } from '#/data/heroui-components'
import { libraries } from '#/data/libraries'
import { magicUiComponents } from '#/data/magic-ui-components'
import { muiComponents } from '#/data/mui-components'
import { muiTemplates } from '#/data/mui-templates'
import { untitledUiComponents } from '#/data/untitled-ui-components'
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, ArrowUpRight, Search } from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/')({ component: Home })

const totalComponents = libraries.reduce(
  (sum, lib) => sum + lib.componentsCount,
  0,
)
const totalExtra = libraries.reduce(
  (sum, lib) => sum + (lib.extraCount ?? 0),
  0,
)

const featuredSamples = [
  {
    library: 'Aceternity UI',
    to: '/aceternity',
    item:
      aceternityComponents.find((c) => c.title === '3D Card Effect') ??
      aceternityComponents[0],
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
    library: 'MUI',
    to: '/mui/components',
    item:
      muiComponents.find((c) => c.title === 'Button') ?? muiComponents[0],
  },
  {
    library: 'Chakra UI',
    to: '/chakra-ui',
    item:
      chakraUiComponents.find((c) => c.title === 'Accordion') ??
      chakraUiComponents[0],
  },
]

const categoryOrder: Array<{
  key: 'Copy-paste' | 'Primitives' | 'Component Kit'
  heading: string
  description: string
}> = [
  {
    key: 'Copy-paste',
    heading: 'Copy-paste component libraries',
    description:
      'Tailwind CSS and Motion components copied directly into your codebase.',
  },
  {
    key: 'Primitives',
    heading: 'Unstyled accessibility primitives',
    description:
      'Behaviour, keyboard navigation, and ARIA primitives ready for your own styles.',
  },
  {
    key: 'Component Kit',
    heading: 'Installed React component kits',
    description:
      'Full component packages installed via npm with themes, forms, and layouts.',
  },
]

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

function Home() {
  const [quickFilter, setQuickFilter] = useState('')

  const matchingLibraries = libraries.filter((lib) =>
    lib.name.toLowerCase().includes(quickFilter.trim().toLowerCase()),
  )

  const dashboardTemplate =
    muiTemplates.find((t) => t.title === 'Dashboard') ?? muiTemplates[0]

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900 antialiased">
      <header className="sticky top-0 z-50 w-full border-b border-neutral-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">
          <Logo />
          <nav className="flex items-center gap-6 text-sm font-medium text-neutral-600">
            <a
              href="#libraries"
              className="transition-colors hover:text-neutral-900"
            >
              Libraries
            </a>
            <a
              href="#samples"
              className="hidden sm:inline-block transition-colors hover:text-neutral-900"
            >
              Previews
            </a>
            <a
              href="#collections"
              className="hidden sm:inline-block transition-colors hover:text-neutral-900"
            >
              Blocks &amp; Templates
            </a>
            <Link
              to="/aceternity"
              className="inline-flex items-center gap-1.5 rounded-[0.625rem] bg-neutral-900 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-neutral-800"
            >
              Open Directory
              <ArrowRight className="size-3.5" />
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-7xl px-4 pt-14 pb-16 md:px-8 md:pt-20 md:pb-24">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-wider text-neutral-500">
                {libraries.length} React UI libraries · {totalComponents}{' '}
                components · {totalExtra} blocks, templates &amp; examples
              </p>
              <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-balance text-neutral-900 sm:text-4xl xl:text-5xl">
                Every free React UI library, indexed in one place.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600">
                free-ui lists the free components, unstyled primitives, blocks,
                and templates from 11 React UI libraries. Every page gives you
                live search, card previews with official links, and a
                three-column text index.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#libraries"
                  className="inline-flex items-center gap-2 rounded-[0.625rem] bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
                >
                  Browse {libraries.length} Libraries
                  <ArrowRight className="size-4" />
                </a>
                <Link
                  to="/aceternity"
                  className="inline-flex items-center gap-2 rounded-[0.625rem] border border-neutral-200 bg-white px-4 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-50"
                >
                  View Aceternity UI ({aceternityComponents.length})
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[20px] border border-neutral-200/80 bg-neutral-100 p-2">
                <div className="rounded-2xl bg-white p-4">
                  <div className="flex items-center gap-2 rounded-xl border border-neutral-200 px-3 py-2 focus-within:border-neutral-400">
                    <Search className="size-4 shrink-0 text-neutral-400" />
                    <input
                      id="library-filter"
                      name="library-filter"
                      aria-label="Filter UI libraries"
                      type="text"
                      value={quickFilter}
                      onChange={(e) => setQuickFilter(e.target.value)}
                      placeholder="Filter the 11 libraries..."
                      className="w-full bg-transparent text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
                    />
                  </div>
                  <div className="mt-3 min-h-[420px]">
                    {matchingLibraries.length === 0 ? (
                      <div className="flex h-[380px] flex-col items-center justify-center text-center">
                        <p className="text-sm font-medium text-neutral-900">
                          No library matches &ldquo;{quickFilter.trim()}&rdquo;
                        </p>
                        <button
                          type="button"
                          onClick={() => setQuickFilter('')}
                          className="mt-3 rounded-lg border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
                        >
                          Reset filter
                        </button>
                      </div>
                    ) : (
                      <ul className="divide-y divide-neutral-100">
                        {matchingLibraries.map((lib) => (
                          <li key={lib.to}>
                            <Link
                              to={lib.to}
                              className="flex items-center justify-between gap-3 py-2.5 text-sm transition-colors hover:text-neutral-600"
                            >
                              <span className="truncate font-medium text-neutral-900">
                                {lib.name}
                              </span>
                              <span className="shrink-0 font-mono text-xs text-neutral-500">
                                {lib.componentsCount}
                                {lib.extraCount
                                  ? ` + ${lib.extraCount} ${lib.extraLabel?.toLowerCase()}`
                                  : ''}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="samples"
          className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-20 md:px-8"
        >
          <div className="flex flex-col justify-between gap-2 border-t border-neutral-200 pt-14 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
                Real previews from the catalog
              </h2>
              <p className="mt-1.5 text-sm text-neutral-600">
                Direct entries from our indexed component lists. Clicking opens
                the component or its library directory.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredSamples.map(({ library, to, item }) => (
              <div
                key={`${library}-${item.url}`}
                className="group flex flex-col justify-between overflow-hidden rounded-[20px] border border-neutral-200/80 bg-neutral-100 p-1.5 transition duration-200 hover:bg-neutral-50"
              >
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-2xl border border-neutral-200/70 bg-white"
                >
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.title}
                      width={1200}
                      height={630}
                      loading="lazy"
                      decoding="async"
                      className={`aspect-[1200/630] w-full bg-neutral-100 transition duration-200 group-hover:scale-[1.01] ${item.image.includes('assets.aceternity.com') ? 'object-cover' : 'object-contain'}`}
                    />
                  )}
                </a>
                <div className="flex items-center justify-between px-3 py-3">
                  <div>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-neutral-900 hover:underline"
                    >
                      {item.title}
                      <ArrowUpRight className="size-3.5 text-neutral-600 transition-colors group-hover:text-neutral-900" />
                    </a>
                    <p className="text-xs text-neutral-500">{library}</p>
                  </div>
                  <Link
                    to={to}
                    className="rounded-lg border border-neutral-200 bg-white px-2.5 py-1 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-100"
                  >
                    Open list
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="libraries"
          className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-20 md:px-8"
        >
          <div className="border-t border-neutral-200 pt-14">
            <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
              All 11 libraries included
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-neutral-600">
              Organized into the three models covered on Aceternity&apos;s
              shadcn/ui alternatives guide.
            </p>
          </div>

          <div className="mt-10 space-y-10">
            {categoryOrder.map((cat) => {
              const group = libraries.filter((l) => l.category === cat.key)
              return (
                <div key={cat.key}>
                  <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-semibold text-neutral-900">
                      {cat.heading}
                    </h3>
                    <p className="text-xs text-neutral-500">
                      {cat.description}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {group.map((lib) => (
                      <Link
                        key={lib.to}
                        to={lib.to}
                        className="group flex flex-col justify-between rounded-[20px] border border-neutral-200/80 bg-neutral-100 p-5 transition duration-200 hover:bg-neutral-50"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-base font-semibold text-neutral-900">
                            {lib.name}
                          </span>
                          <ArrowRight className="size-4 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:text-neutral-900" />
                        </div>
                        <div className="mt-6 flex items-baseline justify-between text-xs text-neutral-600">
                          <span>{lib.componentsCount} free components</span>
                          {lib.extraCount ? (
                            <span className="font-mono text-neutral-500">
                              +{lib.extraCount} {lib.extraLabel}
                            </span>
                          ) : null}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <section
          id="collections"
          className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-20 md:px-8"
        >
          <div className="border-t border-neutral-200 pt-14">
            <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
              Separate free blocks, templates, and examples
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-neutral-600">
              Three libraries also include free multi-part sections or full-page
              templates. Each has its own dedicated overview and browse route.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-[20px] border border-neutral-200/80 bg-neutral-100 p-2 lg:col-span-6">
              <div className="flex h-full flex-col justify-between rounded-2xl bg-white p-5">
                <div>
                  <p className="font-mono text-xs text-neutral-500">
                    MANTINE UI
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-neutral-900">
                    123 responsive UI blocks
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    Headers, navbars, heroes, stats, authentication, and
                    application cards indexed separately from Mantine&apos;s 131
                    core components.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {mantineCategories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-md border border-neutral-200/80 bg-neutral-50 px-2 py-0.5 font-mono text-[11px] text-neutral-600"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/mantine/blocks"
                    className="inline-flex items-center gap-1.5 rounded-[0.625rem] bg-neutral-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-neutral-800"
                  >
                    Browse Blocks (123)
                    <ArrowRight className="size-3.5" />
                  </Link>
                  <Link
                    to="/mantine/components"
                    className="inline-flex items-center gap-1.5 rounded-[0.625rem] border border-neutral-200 bg-white px-3.5 py-2 text-xs font-medium text-neutral-800 hover:bg-neutral-50"
                  >
                    Core Components (131)
                  </Link>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[20px] border border-neutral-200/80 bg-neutral-100 p-2 lg:col-span-6">
              <div className="grid h-full gap-4 rounded-2xl bg-white p-5 sm:grid-cols-2 sm:items-center">
                <div>
                  <p className="font-mono text-xs text-neutral-500">
                    MUI &amp; REACT ARIA
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-neutral-900">
                    8 MUI templates &amp; 7 React Aria examples
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    Free dashboards, checkout, blog, and sign-in templates from
                    MUI, plus accessible pattern examples like Kanban and CRUD
                    tables from React Aria.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <Link
                      to="/mui/templates"
                      className="inline-flex items-center gap-1.5 rounded-[0.625rem] bg-neutral-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-neutral-800"
                    >
                      MUI Templates (8)
                      <ArrowRight className="size-3.5" />
                    </Link>
                    <Link
                      to="/react-aria/examples"
                      className="inline-flex items-center gap-1.5 rounded-[0.625rem] border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-800 hover:bg-neutral-50"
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
                    className="aspect-[1200/630] w-full rounded-xl border border-neutral-200/80 bg-neutral-100 object-contain"
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-20 md:px-8">
          <div className="grid grid-cols-2 gap-4 border-t border-neutral-200 pt-12 md:grid-cols-4">
            <div>
              <p className="font-mono text-2xl font-semibold text-neutral-900">
                {libraries.length}
              </p>
              <p className="mt-1 text-xs text-neutral-600">
                React UI libraries indexed
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-neutral-900">
                {totalComponents}
              </p>
              <p className="mt-1 text-xs text-neutral-600">
                Free component entries
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-neutral-900">
                {totalExtra}
              </p>
              <p className="mt-1 text-xs text-neutral-600">
                Free blocks, templates &amp; examples
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-neutral-900">
                2 views
              </p>
              <p className="mt-1 text-xs text-neutral-600">
                Cards &amp; 3-column list with search
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
