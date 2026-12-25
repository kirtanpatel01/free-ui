import { libraries } from '#/data/libraries'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div className="min-h-screen flex justify-center items-center p-8">
      <ul className="flex flex-col gap-2">
        {libraries.map((lib) => (
          <li key={lib.to}>
            <Link
              to={lib.to}
              className="text-primary underline-offset-4 hover:underline"
            >
              {lib.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
