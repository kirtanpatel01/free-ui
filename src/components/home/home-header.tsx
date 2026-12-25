import { openCommandMenu } from '#/components/command-menu'
import { Logo } from '#/components/logo'
import { buttonStyles } from '#/components/ui/button'
import { useTheme } from '#/hooks/use-theme'
import { cn } from '#/lib/utils'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Moon, Search, Sun } from 'lucide-react'
import * as React from 'react'

export function HomeHeader() {
  const { resolvedTheme, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-200',
        scrolled
          ? 'border-b border-border/70 bg-background/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:px-8">
        <div className="flex items-center gap-6">
          <Logo />
          <nav className="hidden items-center gap-1 md:flex">
            <a
              href="#samples"
              className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              Showcase
            </a>
            <a
              href="#libraries"
              className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              Libraries
            </a>
            <a
              href="#collections"
              className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              Collections
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandMenu}
            className={buttonStyles({
              variant: 'outline',
              size: 'sm',
              className:
                'h-9 gap-2.5 px-3 text-muted-foreground hover:text-foreground',
            })}
          >
            <Search className="size-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded-full bg-muted px-1.5 py-0.5 font-sans text-[10px] font-medium text-muted-foreground ring-1 ring-foreground/5 sm:inline-block dark:ring-foreground/10">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
            className={buttonStyles({
              variant: 'outline',
              size: 'icon',
            })}
          >
            {resolvedTheme === 'dark' ? (
              <Sun className="size-4" />
            ) : (
              <Moon className="size-4" />
            )}
          </button>

          <Link
            to="/aceternity"
            className={buttonStyles({
              size: 'lg',
              className: 'hidden sm:inline-flex',
            })}
          >
            Explore
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </header>
  )
}
