import { LibraryCatalog } from '#/components/library-catalog'
import { muiComponents } from '#/data/mui-components'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/mui/components')({
  component: MuiComponentsPage,
})

function MuiComponentsPage() {
  return (
    <LibraryCatalog
      items={muiComponents}
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'MUI', to: '/mui' },
        { label: 'Components' },
      ]}
    />
  )
}
