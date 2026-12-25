import { openCommandMenu } from '#/components/command-menu'
import { Button, buttonStyles } from '#/components/ui/button'
import { Input } from '#/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '#/components/ui/tabs'
import { libraries } from '#/data/libraries'
import { Link } from '@tanstack/react-router'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Search,
  Sparkles,
  Zap,
} from 'lucide-react'
import { motion } from 'motion/react'
import * as React from 'react'

export function HomeHero() {
  const [sandboxQuery, setSandboxQuery] = React.useState('')
  const [copied, setCopied] = React.useState(false)

  const totalComponents = libraries.reduce(
    (sum, lib) => sum + lib.componentsCount,
    0,
  )

  const handleCopy = () => {
    setCopied(true)
    setTimeout(() => setCopied(false), 1400)
  }

  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div className="bg-grid-zinc mask-radial-fade pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-72 w-[680px] -translate-x-1/2 rounded-full bg-orange-500/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 pt-12 pb-16 md:px-8 md:pt-20 md:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <button
              type="button"
              onClick={openCommandMenu}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-muted/80 p-1 pr-3 text-xs font-medium text-muted-foreground ring-1 ring-foreground/5 transition-colors hover:bg-muted hover:text-foreground dark:ring-foreground/10"
            >
              <span className="inline-flex items-center gap-1 rounded-full bg-linear-to-b from-orange-400 to-orange-600 px-2 py-0.5 text-[11px] font-medium text-orange-50 shadow-xs">
                <Sparkles className="size-3" />
                {libraries.length} libraries
              </span>
              <span>{totalComponents}+ free React components</span>
              <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
            </button>

            <h1 className="mt-6 max-w-xl text-4xl font-semibold tracking-[-0.025em] text-balance text-foreground sm:text-5xl">
              Every free React UI library, indexed with craft.
            </h1>

            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
              Browse components, headless primitives, blocks, and templates with
              live previews and direct official links.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#libraries" className={buttonStyles({ size: 'lg' })}>
                Browse Libraries
                <ArrowRight className="size-4" />
              </a>
              <Link
                to="/aceternity"
                className={buttonStyles({ variant: 'outline', size: 'lg' })}
              >
                Aceternity UI
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
            className="relative lg:col-span-6"
          >
            <div className="mask-showcase-edges -mr-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:-mr-12">
              <div className="space-y-3.5">
                {/* Sandbox 1: Tactile Buttons */}
                <div className="rounded-[20px] bg-muted/60 p-1 ring-1 ring-foreground/5 dark:ring-foreground/10">
                  <div className="rounded-2xl bg-card p-4 shadow-xs ring-1 ring-foreground/5 dark:ring-foreground/10">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-muted-foreground">
                        Button Variants
                      </span>
                      <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                        Interactive
                      </span>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <Button size="sm" onClick={handleCopy}>
                        {copied ? (
                          <>
                            <Check className="size-3.5" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Zap className="size-3.5" />
                            Primary CTA
                          </>
                        )}
                      </Button>
                      <Button variant="outline" size="sm">
                        Outline
                      </Button>
                      <Button variant="secondary" size="sm">
                        Ghost
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Sandbox 2: Pill Search Input */}
                <div className="rounded-[20px] bg-muted/60 p-1 ring-1 ring-foreground/5 dark:ring-foreground/10">
                  <div className="rounded-2xl bg-card p-4 shadow-xs ring-1 ring-foreground/5 dark:ring-foreground/10">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-muted-foreground">
                        Live Pill Input
                      </span>
                      <kbd className="rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
                        ⌘K
                      </kbd>
                    </div>
                    <div className="relative mt-3 flex items-center">
                      <Search className="pointer-events-none absolute left-3.5 size-3.5 text-muted-foreground" />
                      <Input
                        id="hero-sandbox-input"
                        name="hero-sandbox-input"
                        size="sm"
                        value={sandboxQuery}
                        onChange={(e) => setSandboxQuery(e.target.value)}
                        placeholder="Try typing here..."
                        className="pl-9"
                      />
                    </div>
                    <p className="mt-2 truncate text-[11px] text-muted-foreground">
                      {sandboxQuery
                        ? `Filtering for "${sandboxQuery}"`
                        : 'Type to test focus ring & pill depth'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3.5 sm:pt-6">
                {/* Sandbox 3: UI SDK Tabs */}
                <div className="rounded-[20px] bg-muted/60 p-1 ring-1 ring-foreground/5 dark:ring-foreground/10">
                  <div className="rounded-2xl bg-card p-4 shadow-xs ring-1 ring-foreground/5 dark:ring-foreground/10">
                    <span className="text-xs font-medium text-muted-foreground">
                      UI SDK Tabs
                    </span>
                    <Tabs defaultValue="preview" className="mt-3 gap-3">
                      <TabsList className="w-full">
                        <TabsTrigger value="preview">Preview</TabsTrigger>
                        <TabsTrigger value="code">Code</TabsTrigger>
                      </TabsList>
                      <TabsContent
                        value="preview"
                        className="rounded-xl bg-muted/60 p-3 text-xs text-muted-foreground"
                      >
                        Headless keyboard navigation &amp; roving focus built
                        with <code className="text-foreground">@ui-sdk/react</code>.
                      </TabsContent>
                      <TabsContent
                        value="code"
                        className="rounded-xl bg-muted/60 p-3 font-mono text-[11px] text-foreground"
                      >
                        &lt;Tabs defaultValue=&quot;preview&quot; /&gt;
                      </TabsContent>
                    </Tabs>
                  </div>
                </div>

                {/* Sandbox 4: Featured Libraries */}
                <div className="rounded-[20px] bg-muted/60 p-1 ring-1 ring-foreground/5 dark:ring-foreground/10">
                  <div className="rounded-2xl bg-card p-4 shadow-xs ring-1 ring-foreground/5 dark:ring-foreground/10">
                    <span className="text-xs font-medium text-muted-foreground">
                      Top Indexed
                    </span>
                    <div className="mt-3 space-y-1.5">
                      {libraries.slice(0, 3).map((lib) => (
                        <Link
                          key={lib.to}
                          to={lib.to}
                          className="group flex items-center justify-between rounded-xl px-2.5 py-1.5 text-xs transition-colors hover:bg-muted"
                        >
                          <span className="font-medium text-foreground">
                            {lib.name}
                          </span>
                          <span className="inline-flex items-center gap-1 text-muted-foreground group-hover:text-orange-500">
                            {lib.componentsCount}
                            <ArrowUpRight className="size-3" />
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
