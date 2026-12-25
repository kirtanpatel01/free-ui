import { LibraryCatalog } from '#/components/library-catalog'
import { untitledUiComponents } from '#/data/untitled-ui-components'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/untitled-ui')({
  component: UntitledUiPage,
})

function UntitledUiPage() {
  return (
    <LibraryCatalog
      items={untitledUiComponents}
      breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Untitled UI' }]}
    />
  )
}
