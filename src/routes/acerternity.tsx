import { LibraryCatalog } from '#/components/library-catalog'
import { aceternityComponents } from '#/data/aceternity-components'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/acerternity')({
  component: Aceternity,
})

function Aceternity() {
  return (
    <LibraryCatalog
      items={aceternityComponents}
      breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Aceternity UI' }]}
    />
  )
}
