import { LibraryCatalog } from '#/components/library-catalog'
import { aceternityComponents } from '#/data/aceternity-components'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/aceternity')({
  component: AceternityPage,
})

function AceternityPage() {
  return (
    <LibraryCatalog
      items={aceternityComponents}
      breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Aceternity UI' }]}
    />
  )
}

