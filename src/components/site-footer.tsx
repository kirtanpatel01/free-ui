import { libraries } from '#/data/libraries'
import { Link } from '@tanstack/react-router'
import { Logo } from './logo'

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 md:flex-row md:items-start md:justify-between md:px-8">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-3 text-xs leading-relaxed text-neutral-500">
            A curated index of free React UI components, primitives, blocks,
            and templates linked directly to each library&apos;s official site.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-10 gap-y-6 sm:grid-cols-3">
          <div>
            <p className="mb-2.5 text-xs font-semibold text-neutral-900">
              Libraries
            </p>
            <ul className="space-y-1.5 text-xs text-neutral-600">
              {libraries.slice(0, 6).map((lib) => (
                <li key={lib.to}>
                  <Link
                    to={lib.to}
                    className="transition-colors hover:text-neutral-900 hover:underline"
                  >
                    {lib.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-2.5 text-xs font-semibold text-neutral-900">
              More Libraries
            </p>
            <ul className="space-y-1.5 text-xs text-neutral-600">
              {libraries.slice(6).map((lib) => (
                <li key={lib.to}>
                  <Link
                    to={lib.to}
                    className="transition-colors hover:text-neutral-900 hover:underline"
                  >
                    {lib.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-2.5 text-xs font-semibold text-neutral-900">
              Blocks &amp; Templates
            </p>
            <ul className="space-y-1.5 text-xs text-neutral-600">
              <li>
                <Link
                  to="/mantine/blocks"
                  className="transition-colors hover:text-neutral-900 hover:underline"
                >
                  Mantine UI Blocks
                </Link>
              </li>
              <li>
                <Link
                  to="/mui/templates"
                  className="transition-colors hover:text-neutral-900 hover:underline"
                >
                  MUI Templates
                </Link>
              </li>
              <li>
                <Link
                  to="/react-aria/examples"
                  className="transition-colors hover:text-neutral-900 hover:underline"
                >
                  React Aria Examples
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}

