import { LibraryCatalog } from '#/components/library-catalog'
import { heroUiComponents } from '#/data/heroui-components'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/heroui')({
  component: HeroUiPage,
})

function HeroUiPage() {
  return (
    <LibraryCatalog
      items={heroUiComponents}
      breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'HeroUI' }]}
    />
  )
}
