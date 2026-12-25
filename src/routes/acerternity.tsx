import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/acerternity')({
  beforeLoad: () => {
    throw redirect({ to: '/aceternity', replace: true })
  },
})
