import { LibraryOverview } from '#/components/library-overview'
import { mantineBlocks } from '#/data/mantine-blocks'
import { mantineComponents } from '#/data/mantine-components'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/mantine/')({
  component: MantineOverview,
})

function MantineOverview() {
  return (
    <LibraryOverview
      name="Mantine"
      breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Mantine' }]}
      sections={[
        {
          title: 'Components',
          items: mantineComponents,
          browseLabel: 'Browse all components',
          browseTo: '/mantine/components',
        },
        {
          title: 'Blocks',
          items: mantineBlocks,
          browseLabel: 'Browse all blocks',
          browseTo: '/mantine/blocks',
        },
      ]}
    />
  )
}
