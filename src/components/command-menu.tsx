import { Input } from '#/components/ui/input'
import { aceternityComponents } from '#/data/aceternity-components'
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
  href: string
  external?: boolean
}

const pageEntries: CommandEntry[] = [
  {
    id: 'page-home',
    title: 'Home',
    subtitle: 'Overview & featured components',
    href: '/',
  },
  {
    id: 'page-aceternity',
    title: 'Aceternity UI',
    subtitle: `${aceternityComponents.length} free components`,
    href: '/aceternity',
  },
]

const componentEntries: CommandEntry[] = (
  aceternityComponents as LibraryItem[]
).map((c) => ({
  id: `ac-${c.url}`,
  title: c.title,
  subtitle: 'Aceternity UI',
  href: c.url,
  external: true,
}))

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
      return [...pageEntries, ...componentEntries.slice(0, 12)]
    }
    const pages = pageEntries.filter(
      (item) =>
        item.title.toLowerCase().includes(trimmed) ||
        item.subtitle.toLowerCase().includes(trimmed),
    )
    const components = componentEntries
      .filter((item) => item.title.toLowerCase().includes(trimmed))
      .slice(0, 24)
    return [...pages, ...components]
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
          className="w-full max-w-xl rounded-2xl border border-border/80 bg-card shadow-2xl outline-none"
          onKeyDown={handleKeyDown}
        >
          <DialogTitle className="sr-only">
            Search Aceternity UI components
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
                placeholder={`Search ${aceternityComponents.length} Aceternity UI components...`}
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
                No components match &ldquo;{query.trim()}&rdquo;.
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
                        {entry.external ? (
                          <ArrowUpRight
                            className={cn(
                              'size-3.5 shrink-0 transition-colors',
                              isActive
                                ? 'text-primary'
                                : 'text-muted-foreground',
                            )}
                          />
                        ) : (
                          <ArrowRight
                            className={cn(
                              'size-3.5 shrink-0 transition-colors',
                              isActive
                                ? 'text-primary'
                                : 'text-muted-foreground',
                            )}
                          />
                        )}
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
        </DialogContent>
      </DialogViewport>
    </Dialog>
  )
}
