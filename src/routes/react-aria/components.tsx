import { LibraryCatalog } from '#/components/library-catalog'
import { reactAriaComponents } from '#/data/react-aria-components'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/react-aria/components')({
  component: ReactAriaComponentsPage,
})

function ReactAriaComponentsPage() {
  return (
    <LibraryCatalog
      items={reactAriaComponents}
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'React Aria', to: '/react-aria' },
        { label: 'Components' },
      ]}
    />
  )
}
