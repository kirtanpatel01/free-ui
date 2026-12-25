import { Button } from '#/components/ui/button'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <div className='flex justify-center items-center gap-2'>
        <span>
          Browse all acerternity free components:
        </span>
        <Button variant={'link'} className=''>
          <Link to="/acerternity">View all</Link>
        </Button>
      </div>
    </div>
  )
}
