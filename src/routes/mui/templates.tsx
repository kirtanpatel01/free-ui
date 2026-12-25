import { LibraryCatalog } from '#/components/library-catalog'
import { muiTemplates } from '#/data/mui-templates'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/mui/templates')({
  component: MuiTemplatesPage,
})

function MuiTemplatesPage() {
  return (
    <LibraryCatalog
      items={muiTemplates}
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'MUI', to: '/mui' },
        { label: 'Templates' },
      ]}
    />
  )
}
