import { LibraryCatalog } from '#/components/library-catalog'
import { mantineComponents } from '#/data/mantine-components'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/mantine/components')({
  component: MantineComponentsPage,
})

function MantineComponentsPage() {
  return (
    <LibraryCatalog
      items={mantineComponents}
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Mantine', to: '/mantine' },
        { label: 'Components' },
      ]}
    />
  )
}
