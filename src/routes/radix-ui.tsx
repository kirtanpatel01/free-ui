import { LibraryCatalog } from '#/components/library-catalog'
import { radixUiComponents } from '#/data/radix-ui-components'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/radix-ui')({
  component: RadixUiPage,
})

function RadixUiPage() {
  return (
    <LibraryCatalog
      items={radixUiComponents}
      breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Radix UI' }]}
    />
  )
}
