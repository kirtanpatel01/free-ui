import { LibraryCatalog } from '#/components/library-catalog'
import { chakraUiComponents } from '#/data/chakra-ui-components'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/chakra-ui')({
  component: ChakraUiPage,
})

function ChakraUiPage() {
  return (
    <LibraryCatalog
      items={chakraUiComponents}
      breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Chakra UI' }]}
    />
  )
}
