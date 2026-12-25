import { LibraryOverview } from '#/components/library-overview'
import { reactAriaComponents } from '#/data/react-aria-components'
import { reactAriaExamples } from '#/data/react-aria-examples'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/react-aria/')({
  component: ReactAriaOverview,
})

function ReactAriaOverview() {
  return (
    <LibraryOverview
      name="React Aria"
      breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'React Aria' }]}
      sections={[
        {
          title: 'Components',
          items: reactAriaComponents,
          browseLabel: 'Browse all components',
          browseTo: '/react-aria/components',
        },
        {
          title: 'Examples',
          items: reactAriaExamples,
          browseLabel: 'Browse all examples',
          browseTo: '/react-aria/examples',
        },
      ]}
    />
  )
}
