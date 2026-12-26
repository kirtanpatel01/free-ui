import { Header } from '#/components/home/header'
import { Button } from '#/components/ui/button'
import { Card, CardHeader, CardTitle } from '#/components/ui/card'
import { GooeyInput } from '#/components/ui/gooey-input'
import { PreviewImage } from '#/components/ui/preview-image'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '#/components/ui/tabs'
import { aceternityComponents } from '#/data/aceternity-components'
import { libraries } from '#/data/libraries'
import type { LibraryItem } from '#/data/types'
import { createFileRoute } from '@tanstack/react-router'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { useMemo, useState } from 'react'

export const Route = createFileRoute('/aceternity')({
  component: AceternityPage,
})

const items: LibraryItem[] = aceternityComponents
const libraryMeta = libraries.find((l) => l.name === 'Aceternity UI')

function AceternityPage() {
  const [query, setQuery] = useState('')
  const [hoveredUrl, setHoveredUrl] = useState<string | null>(null)

  const { scrollY } = useScroll()
  const stickyShadow = useTransform(
    scrollY,
    [0, 64],
    ['0 0 0 rgba(0, 0, 0, 0)', '0 8px 24px -12px rgba(0, 0, 0, 0.18)'],
  )

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items
      .filter((item) => !q || item.title.toLowerCase().includes(q))
      .sort((a, b) => a.title.localeCompare(b.title))
  }, [query])

  const emptyState = (
    <motion.div
      key="empty"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center rounded-xl border border-border/80 bg-card px-6 py-16 text-center"
    >
      <p className="font-medium text-foreground">
        No results match {query.trim() ? `"${query.trim()}"` : 'this filter'}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">
        Try a different keyword or reset your search.
      </p>
      <Button
        variant="outline"
        size="sm"
        className="mt-4"
        onClick={() => setQuery('')}
      >
        Reset search
      </Button>
    </motion.div>
  )

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <Tabs defaultValue="cards" className="flex-1 gap-0">
        <motion.div
          style={{ boxShadow: stickyShadow }}
          className="sticky top-12 z-30 bg-background/90 backdrop-blur-md"
        >
          <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4 md:px-8">
            <div>
              {libraryMeta ? (
                <a
                  href={libraryMeta.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 hover:underline"
                >
                  <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    Aceternity UI
                  </h1>
                </a>
              ) : (
                <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  Aceternity UI
                </h1>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <p className="min-w-[84px] text-right text-xs font-medium tabular-nums text-muted-foreground">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={filteredItems.length}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    className="inline-block"
                  >
                    {filteredItems.length}
                  </motion.span>
                </AnimatePresence>{' '}
                of {items.length} items
              </p>
              <GooeyInput
                value={query}
                onValueChange={setQuery}
                placeholder="Search..."
                collapsedWidth={140}
                expandedWidth={190}
                // expandedOffset={40}
              />
              <TabsList>
                <TabsTrigger value="cards">Cards</TabsTrigger>
                <TabsTrigger value="list">List</TabsTrigger>
              </TabsList>
            </div>
          </div>
        </motion.div>

        <div className="mx-auto w-full max-w-5xl px-4 pt-6 pb-16 md:px-8">
          <TabsContent value="cards">
            <AnimatePresence mode="wait">
              {filteredItems.length === 0 ? (
                emptyState
              ) : (
                <div
                  key="cards-grid"
                  className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {filteredItems.map((item) => (
                    <a
                      key={item.url}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group"
                    >
                      <Card className="h-full justify-between border-none shadow-[0_0_2px_1px] shadow-secondary/20">
                        <PreviewImage src={item.image} alt={item.title} />
                        <CardHeader>
                          <div className="flex items-start justify-between gap-2">
                            <CardTitle className="text-base">
                              {item.title}
                            </CardTitle>
                          </div>
                        </CardHeader>
                      </Card>
                    </a>
                  ))}
                </div>
              )}
            </AnimatePresence>
          </TabsContent>

          <TabsContent value="list">
            <AnimatePresence mode="wait">
              {filteredItems.length === 0 ? (
                emptyState
              ) : (
                <ul
                  key="list-grid"
                  className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3"
                  onMouseLeave={() => setHoveredUrl(null)}
                >
                  <AnimatePresence mode="popLayout" initial={false}>
                    {filteredItems.map((item) => {
                      const isHovered = hoveredUrl === item.url
                      return (
                        <motion.li
                          key={item.url}
                          layout
                          initial={{ opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.96 }}
                          transition={{
                            type: 'spring',
                            stiffness: 400,
                            damping: 30,
                          }}
                        >
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onMouseEnter={() => setHoveredUrl(item.url)}
                            onFocus={() => setHoveredUrl(item.url)}
                            onBlur={() => setHoveredUrl(null)}
                            className="relative inline-flex w-fit items-center justify-between gap-2 rounded-full px-3 py-2 font-medium text-foreground transition-colors"
                          >
                            {isHovered && (
                              <motion.span
                                layoutId="list-hover-pill"
                                aria-hidden="true"
                                transition={{
                                  type: 'spring',
                                  stiffness: 380,
                                  damping: 26,
                                  mass: 0.65,
                                }}
                                className="absolute inset-0 rounded-full border border-secondary-border bg-linear-to-b from-secondary-subtle to-secondary shadow inset-shadow-xs inset-shadow-secondary-inset"
                              />
                            )}
                            <span
                              className={`relative z-10 truncate transition-colors ${isHovered ? 'text-secondary-foreground' : 'text-foreground'}`}
                            >
                              {item.title}
                            </span>
                          </a>
                        </motion.li>
                      )
                    })}
                  </AnimatePresence>
                </ul>
              )}
            </AnimatePresence>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  )
}
