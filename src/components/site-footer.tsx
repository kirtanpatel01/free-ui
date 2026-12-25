import { libraries } from '#/data/libraries'
import { useTheme, type ThemeMode } from '#/hooks/use-theme'
import { cn } from '#/lib/utils'
import { Link } from '@tanstack/react-router'
import { Monitor, Moon, Sun } from 'lucide-react'
import { Logo } from './logo'

const themeOptions: Array<{
  value: ThemeMode
  label: string
  icon: typeof Sun
}> = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'system', label: 'System', icon: Monitor },
  { value: 'dark', label: 'Dark', icon: Moon },
]

export function SiteFooter() {
  const { theme, setTheme } = useTheme()

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-border/80 bg-background">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-10 md:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Curated index of free React UI components, headless primitives,
              blocks, and templates.
            </p>
            <div className="mt-5 inline-flex items-center gap-1 rounded-full bg-muted/80 p-1 ring-1 ring-foreground/5 dark:ring-foreground/10">
              {themeOptions.map((option) => {
                const Icon = option.icon
                const active = theme === option.value
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setTheme(option.value)}
                    aria-label={`Use ${option.label} theme`}
                    className={cn(
                      'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-all',
                      active
                        ? 'bg-background text-foreground shadow-xs ring-1 ring-foreground/5 dark:ring-foreground/10'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    <Icon className="size-3.5" />
                    <span>{option.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-6 text-sm sm:grid-cols-3">
            <div>
              <p className="mb-2.5 font-semibold text-foreground">Libraries</p>
              <ul className="space-y-1.5 text-muted-foreground">
                {libraries.slice(0, 6).map((lib) => (
                  <li key={lib.to}>
                    <Link
                      to={lib.to}
                      className="transition-colors hover:text-foreground hover:underline"
                    >
                      {lib.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-2.5 font-semibold text-foreground">
                More Libraries
              </p>
              <ul className="space-y-1.5 text-muted-foreground">
                {libraries.slice(6).map((lib) => (
                  <li key={lib.to}>
                    <Link
                      to={lib.to}
                      className="transition-colors hover:text-foreground hover:underline"
                    >
                      {lib.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-2.5 font-semibold text-foreground">
                Blocks &amp; Templates
              </p>
              <ul className="space-y-1.5 text-muted-foreground">
                <li>
                  <Link
                    to="/mantine/blocks"
                    className="transition-colors hover:text-foreground hover:underline"
                  >
                    Mantine UI Blocks
                  </Link>
                </li>
                <li>
                  <Link
                    to="/mui/templates"
                    className="transition-colors hover:text-foreground hover:underline"
                  >
                    MUI Templates
                  </Link>
                </li>
                <li>
                  <Link
                    to="/react-aria/examples"
                    className="transition-colors hover:text-foreground hover:underline"
                  >
                    React Aria Examples
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            Built with React, TanStack Router, Tailwind CSS v4, Motion, and UI
            SDK.
          </p>
          <p>Direct links to official open-source documentation.</p>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none select-none overflow-hidden text-center text-[15vw] leading-[0.82] font-bold tracking-tighter text-foreground/[0.03] dark:text-foreground/[0.04]"
      >
        FREE-UI
      </div>
    </footer>
  )
}
