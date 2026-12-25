import { LibraryOverview } from '#/components/library-overview'
import { muiComponents } from '#/data/mui-components'
import { muiTemplates } from '#/data/mui-templates'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/mui/')({
  component: MuiOverview,
})

function MuiOverview() {
  return (
    <LibraryOverview
      name="MUI"
      breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'MUI' }]}
      sections={[
        {
          title: 'Components',
          items: muiComponents,
          browseLabel: 'Browse all components',
          browseTo: '/mui/components',
        },
        {
          title: 'Templates',
          items: muiTemplates,
          browseLabel: 'Browse all templates',
          browseTo: '/mui/templates',
        },
      ]}
    />
  )
}
