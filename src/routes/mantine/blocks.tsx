import { LibraryCatalog } from '#/components/library-catalog'
import { mantineBlocks } from '#/data/mantine-blocks'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/mantine/blocks')({
  component: MantineBlocksPage,
})

function MantineBlocksPage() {
  return (
    <LibraryCatalog
      items={mantineBlocks}
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Mantine', to: '/mantine' },
        { label: 'Blocks' },
      ]}
    />
  )
}
