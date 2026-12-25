import { LibraryCatalog } from '#/components/library-catalog'
import { reactAriaExamples } from '#/data/react-aria-examples'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/react-aria/examples')({
  component: ReactAriaExamplesPage,
})

function ReactAriaExamplesPage() {
  return (
    <LibraryCatalog
      items={reactAriaExamples}
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'React Aria', to: '/react-aria' },
        { label: 'Examples' },
      ]}
    />
  )
}
