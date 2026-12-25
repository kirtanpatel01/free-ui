import { LibraryCatalog } from '#/components/library-catalog'
import { baseUiComponents } from '#/data/base-ui-components'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/base-ui')({
  component: BaseUiPage,
})

function BaseUiPage() {
  return (
    <LibraryCatalog
      items={baseUiComponents}
      breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Base UI' }]}
    />
  )
}
