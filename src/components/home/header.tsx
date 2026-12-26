import { Logo } from '#/components/logo'
import { buttonStyles } from '#/components/ui/button'
import { useTheme } from '#/hooks/use-theme'
import { cn } from '#/lib/utils'
import { Moon, Sun } from 'lucide-react'
import * as React from 'react'

export function Header() {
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
        'sticky top-0 z-40 w-full transition-colors duration-200',
        scrolled ? 'bg-background/90 backdrop-blur-md' : 'bg-background',
      )}
    >
      <div className="mx-auto flex h-12 max-w-5xl items-center justify-between gap-4 px-4 md:px-8">
        <Logo />
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
          className={buttonStyles({
            variant: 'secondary',
            size: 'icon-sm',
          })}
        >
          {resolvedTheme === 'dark' ? (
            <Sun className="size-4" />
          ) : (
            <Moon className="size-4" />
          )}
        </button>
      </div>
    </header>
  )
}
