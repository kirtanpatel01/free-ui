import { LibraryCatalog } from '#/components/library-catalog'
import { arkUiComponents } from '#/data/ark-ui-components'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/ark-ui')({
  component: ArkUiPage,
})

function ArkUiPage() {
  return (
    <LibraryCatalog
      items={arkUiComponents}
      breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Ark UI' }]}
    />
  )
}
