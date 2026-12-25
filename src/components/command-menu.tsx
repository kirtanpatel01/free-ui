import { Input } from '#/components/ui/input'
import { aceternityComponents } from '#/data/aceternity-components'
import { arkUiComponents } from '#/data/ark-ui-components'
import { baseUiComponents } from '#/data/base-ui-components'
import { chakraUiComponents } from '#/data/chakra-ui-components'
import { heroUiComponents } from '#/data/heroui-components'
import { libraries } from '#/data/libraries'
import { magicUiComponents } from '#/data/magic-ui-components'
import { mantineBlocks } from '#/data/mantine-blocks'
import { mantineComponents } from '#/data/mantine-components'
import { muiComponents } from '#/data/mui-components'
import { muiTemplates } from '#/data/mui-templates'
import { radixUiComponents } from '#/data/radix-ui-components'
import { reactAriaComponents } from '#/data/react-aria-components'
import { reactAriaExamples } from '#/data/react-aria-examples'
import { untitledUiComponents } from '#/data/untitled-ui-components'
import type { LibraryItem } from '#/data/types'
import { cn } from '#/lib/utils'
import { useNavigate } from '@tanstack/react-router'
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogViewport,
} from '@ui-sdk/react/dialog'
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react'
import * as React from 'react'

interface CommandEntry {
  id: string
  title: string
  subtitle: string
  badge?: string
  href: string
  external?: boolean
}

const subCollections: CommandEntry[] = [
  {
    id: 'sub-mantine-blocks',
    title: 'Mantine UI Blocks',
    subtitle: '123 responsive UI blocks',
    badge: 'Blocks',
    href: '/mantine/blocks',
  },
  {
    id: 'sub-mantine-components',
    title: 'Mantine Core Components',
    subtitle: '131 core components',
    badge: 'Components',
    href: '/mantine/components',
  },
  {
    id: 'sub-mui-templates',
    title: 'MUI Templates',
    subtitle: '8 free page templates',
    badge: 'Templates',
    href: '/mui/templates',
  },
  {
    id: 'sub-mui-components',
    title: 'MUI Components',
    subtitle: '71 Material UI components',
    badge: 'Components',
    href: '/mui/components',
  },
  {
    id: 'sub-react-aria-examples',
    title: 'React Aria Examples',
    subtitle: '7 accessible pattern examples',
    badge: 'Examples',
    href: '/react-aria/examples',
  },
  {
    id: 'sub-react-aria-components',
    title: 'React Aria Components',
    subtitle: '51 accessible primitives',
    badge: 'Primitives',
    href: '/react-aria/components',
  },
]

const libraryEntries: CommandEntry[] = libraries.map((lib) => ({
  id: `lib-${lib.to}`,
  title: lib.name,
  subtitle: `${lib.componentsCount} components${lib.extraCount ? ` + ${lib.extraCount} ${lib.extraLabel}` : ''}`,
  badge: lib.category,
  href: lib.to,
}))

function toEntries(
  items: LibraryItem[],
  prefix: string,
  subtitle: string,
): CommandEntry[] {
  return items.map((c) => ({
    id: `${prefix}-${c.url}`,
    title: c.title,
    subtitle,
    badge: c.category,
    href: c.url,
    external: true,
  }))
}

const allComponentEntries: CommandEntry[] = [
  ...toEntries(aceternityComponents, 'ac', 'Aceternity UI'),
  ...toEntries(magicUiComponents, 'mg', 'Magic UI'),
  ...toEntries(arkUiComponents, 'ak', 'Ark UI'),
  ...toEntries(baseUiComponents, 'bu', 'Base UI'),
  ...toEntries(radixUiComponents, 'rx', 'Radix UI'),
  ...toEntries(untitledUiComponents, 'ut', 'Untitled UI'),
  ...toEntries(chakraUiComponents, 'ck', 'Chakra UI'),
  ...toEntries(heroUiComponents, 'hu', 'HeroUI'),
  ...toEntries(mantineComponents, 'mc', 'Mantine'),
  ...toEntries(mantineBlocks, 'mb', 'Mantine Blocks'),
  ...toEntries(muiComponents, 'mu', 'MUI'),
  ...toEntries(muiTemplates, 'mt', 'MUI Templates'),
  ...toEntries(reactAriaComponents, 'rc', 'React Aria'),
  ...toEntries(reactAriaExamples, 're', 'React Aria Examples'),
]

const COMMAND_MENU_EVENT = 'free-ui:open-command-menu'

export function openCommandMenu() {
  window.dispatchEvent(new CustomEvent(COMMAND_MENU_EVENT))
}

export function CommandMenu() {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState('')
  const [activeIndex, setActiveIndex] = React.useState(0)
  const navigate = useNavigate()
  const inputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    const onOpen = () => setOpen(true)
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((prev) => !prev)
      }
    }
    window.addEventListener(COMMAND_MENU_EVENT, onOpen)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener(COMMAND_MENU_EVENT, onOpen)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  React.useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIndex(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  const trimmed = query.trim().toLowerCase()

  const results = React.useMemo(() => {
    if (!trimmed) {
      return [...libraryEntries, ...subCollections]
    }
    const libMatches = [...libraryEntries, ...subCollections].filter(
      (item) =>
        item.title.toLowerCase().includes(trimmed) ||
        item.subtitle.toLowerCase().includes(trimmed),
    )
    const componentMatches = allComponentEntries
      .filter(
        (item) =>
          item.title.toLowerCase().includes(trimmed) ||
          item.subtitle.toLowerCase().includes(trimmed),
      )
      .slice(0, 24)
    return [...libMatches, ...componentMatches]
  }, [trimmed])

  React.useEffect(() => {
    setActiveIndex(0)
  }, [trimmed])

  const handleSelect = React.useCallback(
    (entry: CommandEntry) => {
      setOpen(false)
      if (entry.external) {
        window.open(entry.href, '_blank', 'noopener,noreferrer')
      } else {
        navigate({ to: entry.href })
      }
    },
    [navigate],
  )

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (results.length === 0) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((prev) => (prev + 1) % results.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const selected = results[activeIndex]
      if (selected) handleSelect(selected)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogBackdrop className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs" />
      <DialogViewport className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[12vh]">
        <DialogContent
          initialFocus={() => inputRef.current}
          className="w-full max-w-xl rounded-[20px] bg-muted/80 p-1.5 shadow-2xl ring-1 ring-foreground/10 outline-none"
          onKeyDown={handleKeyDown}
        >
          <div className="overflow-hidden rounded-2xl bg-card ring-1 ring-foreground/5 dark:ring-foreground/10">
            <DialogTitle className="sr-only">
              Search libraries and components
            </DialogTitle>
            <div className="flex items-center gap-2 border-b border-border/80 px-3 py-3">
              <div className="relative flex flex-1 items-center">
                <Search className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground" />
                <Input
                  ref={inputRef}
                  id="command-menu-search"
                  name="command-menu-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search 11 libraries or 800+ components..."
                  className="pl-10"
                />
              </div>
              <DialogClose
                aria-label="Close search"
                className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="size-4" />
              </DialogClose>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <div className="py-12 text-center text-sm text-muted-foreground">
                  No libraries or components match &ldquo;{query.trim()}&rdquo;.
                </div>
              ) : (
                <ul className="space-y-0.5">
                  {results.map((entry, idx) => {
                    const isActive = idx === activeIndex
                    return (
                      <li key={entry.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => handleSelect(entry)}
                          className={cn(
                            'flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors',
                            isActive
                              ? 'bg-muted text-foreground'
                              : 'text-foreground/85 hover:bg-muted/60',
                          )}
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-foreground">
                              {entry.title}
                            </p>
                            <p className="truncate text-xs text-muted-foreground">
                              {entry.subtitle}
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            {entry.badge && (
                              <span className="rounded-full bg-background px-2 py-0.5 text-[11px] font-medium text-muted-foreground ring-1 ring-foreground/5 dark:ring-foreground/10">
                                {entry.badge}
                              </span>
                            )}
                            {entry.external ? (
                              <ArrowUpRight
                                className={cn(
                                  'size-3.5 transition-colors',
                                  isActive
                                    ? 'text-orange-500'
                                    : 'text-muted-foreground',
                                )}
                              />
                            ) : (
                              <ArrowRight
                                className={cn(
                                  'size-3.5 transition-colors',
                                  isActive
                                    ? 'text-orange-500'
                                    : 'text-muted-foreground',
                                )}
                              />
                            )}
                          </div>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-border/80 bg-muted/40 px-4 py-2 text-[11px] text-muted-foreground">
              <span>Use ↑ ↓ to navigate · Enter to open</span>
              <span>ESC to close</span>
            </div>
          </div>
        </DialogContent>
      </DialogViewport>
    </Dialog>
  )
}
