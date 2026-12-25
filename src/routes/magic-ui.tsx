import { LibraryCatalog } from '#/components/library-catalog'
import { magicUiComponents } from '#/data/magic-ui-components'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/magic-ui')({
  component: MagicUiPage,
})

function MagicUiPage() {
  return (
    <LibraryCatalog
      items={magicUiComponents}
      breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Magic UI' }]}
    />
  )
}
